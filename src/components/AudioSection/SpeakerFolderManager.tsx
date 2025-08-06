import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Folder, Users, Trash2, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { deleteFileFromStorage } from "@/lib/deleteHelpers";

interface FolderResult {
  speaker: string;
  folderName: string;
  error?: string;
  reason?: string;
  data?: any;
}

interface BulkCreateResult {
  success: boolean;
  message: string;
  newSpeakersAdded: number;
  folderResults: {
    created: FolderResult[];
    errors: FolderResult[];
    skipped: FolderResult[];
  };
  summary: {
    totalSpeakers: number;
    foldersCreated: number;
    foldersSkipped: number;
    errors: number;
  };
}

export const SpeakerFolderManager: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<BulkCreateResult | null>(null);
  const [currentFolders, setCurrentFolders] = useState<string[]>([]);
  const [speakers, setSpeakers] = useState<any[]>([]);
  const [isLoadingFolders, setIsLoadingFolders] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cleanupResults, setCleanupResults] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadCurrentFolders();
    loadSpeakers();
  }, []);

  const loadCurrentFolders = async () => {
    setIsLoadingFolders(true);
    try {
      const { data, error } = await supabase.storage
        .from('audios')
        .list('', { limit: 100 });

      if (error) throw error;
      
      // Filter out files and get only folders
      const folders = data?.filter(item => !item.name.includes('.')) || [];
      setCurrentFolders(folders.map(folder => folder.name));
    } catch (error) {
      console.error('Error loading folders:', error);
      toast({
        title: "Error",
        description: "Failed to load current folders",
        variant: "destructive",
      });
    } finally {
      setIsLoadingFolders(false);
    }
  };

  const loadSpeakers = async () => {
    try {
      const { data, error } = await supabase
        .from('speakers')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setSpeakers(data || []);
    } catch (error) {
      console.error('Error loading speakers:', error);
    }
  };

  const deleteSpeakerFolder = async (folderName: string, speakerId?: string) => {
    try {
      // First delete all files in the folder
      const { data: files } = await supabase.storage
        .from('audios')
        .list(folderName);

      if (files && files.length > 0) {
        const filePaths = files.map(file => `${folderName}/${file.name}`);
        await supabase.storage
          .from('audios')
          .remove(filePaths);
      }

      // If speaker exists, deactivate it
      if (speakerId) {
        await supabase
          .from('speakers')
          .update({ is_active: false })
          .eq('id', speakerId);
      }

      await loadCurrentFolders();
      await loadSpeakers();
      
      toast({
        title: "Folder Deleted",
        description: `Successfully deleted folder: ${folderName}`,
      });
    } catch (error) {
      console.error('Error deleting folder:', error);
      toast({
        title: "Error",
        description: `Failed to delete folder: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const handleBulkCreate = async () => {
    console.log('=== STARTING BULK CREATE FROM FRONTEND ===');
    setIsProcessing(true);
    setResults(null);
    
    try {
      console.log('Calling supabase.functions.invoke with bulk-create-speaker-folders');
      const { data, error } = await supabase.functions.invoke('bulk-create-speaker-folders');
      
      console.log('Function call response:', { data, error });
      
      if (error) {
        console.error('Function call error:', error);
        throw new Error(error.message);
      }
      
      setResults(data);
      
      if (data.success) {
        toast({
          title: "Folders Created Successfully",
          description: `Created ${data.summary.foldersCreated} new folders, skipped ${data.summary.foldersSkipped} existing ones`,
        });
        // Refresh the current folders list
        await loadCurrentFolders();
        await loadSpeakers();
      }
    } catch (error) {
      console.error('=== BULK CREATE ERROR ===');
      console.error('Error details:', error);
      console.error('Failed to create speaker folders:', error);
      toast({
        title: "Error",
        description: `Failed to create folders: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      console.log('=== BULK CREATE FINISHED ===');
      setIsProcessing(false);
    }
  };

  const handleCleanupAnalysis = async () => {
    setIsAnalyzing(true);
    setCleanupResults(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('cleanup-speaker-folders');
      
      if (error) {
        throw error;
      }
      
      setCleanupResults(data);
      toast({
        title: "Analysis Complete",
        description: "Folder analysis completed. Review the results below.",
      });
    } catch (error) {
      console.error('Error in cleanup analysis:', error);
      toast({
        title: "Error",
        description: "Failed to analyze folders",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Folder className="h-5 w-5" />
          Speaker Folder Manager
        </CardTitle>
        <CardDescription>
          Automatically create storage folders for all speakers and sync missing speakers from audio tracks
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This will create folders for all active speakers and add any missing speakers found in audio tracks to the speakers table.
          </AlertDescription>
        </Alert>

        <div className="flex gap-2">
          <Button 
            onClick={handleBulkCreate} 
            disabled={isProcessing || isLoadingFolders}
            className="flex-1"
          >
            {isProcessing ? (
              "Creating Folders..."
            ) : (
              <>
                <Users className="h-4 w-4 mr-2" />
                Create All Speaker Folders
              </>
            )}
          </Button>
          <Button 
            onClick={handleCleanupAnalysis} 
            disabled={isAnalyzing || isLoadingFolders}
            variant="secondary"
            className="flex-1"
          >
            {isAnalyzing ? (
              "Analyzing..."
            ) : (
              <>
                <AlertCircle className="h-4 w-4 mr-2" />
                Fix Duplicate Folders
              </>
            )}
          </Button>
          <Button 
            onClick={loadCurrentFolders} 
            disabled={isLoadingFolders}
            variant="outline"
            size="icon"
          >
            <RefreshCw className={`h-4 w-4 ${isLoadingFolders ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Current Folders Section */}
        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Current Folders in Storage ({currentFolders.length})</h3>
          {isLoadingFolders ? (
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          ) : currentFolders.length > 0 ? (
            <div className="max-h-60 overflow-y-auto space-y-2">
              {currentFolders.map((folderName) => {
                const speaker = speakers.find(s => s.folder_name === folderName);
                return (
                  <div key={folderName} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Folder className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium text-sm">{folderName}</div>
                        {speaker && (
                          <div className="text-xs text-muted-foreground">
                            {speaker.name} • {speaker.specialty}
                          </div>
                        )}
                      </div>
                    </div>
                    <Button
                      onClick={() => deleteSpeakerFolder(folderName, speaker?.id)}
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          ) : (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                No folders found in the audios bucket.
              </AlertDescription>
            </Alert>
          )}
        </div>

        {results && (
          <div className="space-y-4 mt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{results.summary.totalSpeakers}</div>
                <div className="text-sm text-muted-foreground">Total Speakers</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{results.summary.foldersCreated}</div>
                <div className="text-sm text-muted-foreground">Created</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{results.summary.foldersSkipped}</div>
                <div className="text-sm text-muted-foreground">Skipped</div>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{results.summary.errors}</div>
                <div className="text-sm text-muted-foreground">Errors</div>
              </div>
            </div>

            {results.newSpeakersAdded > 0 && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Added {results.newSpeakersAdded} new speakers from audio tracks to the speakers table.
                </AlertDescription>
              </Alert>
            )}

            {results.folderResults.created.length > 0 && (
              <div>
                <h4 className="font-medium text-green-600 mb-2">✅ Created Folders ({results.folderResults.created.length})</h4>
                <div className="max-h-32 overflow-y-auto bg-green-50 rounded p-2">
                  {results.folderResults.created.map((result, index) => (
                    <div key={index} className="text-sm text-green-800">
                      {result.speaker} → {result.folderName}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {results.folderResults.skipped.length > 0 && (
              <div>
                <h4 className="font-medium text-blue-600 mb-2">ℹ️ Skipped Folders ({results.folderResults.skipped.length})</h4>
                <div className="max-h-32 overflow-y-auto bg-blue-50 rounded p-2">
                  {results.folderResults.skipped.map((result, index) => (
                    <div key={index} className="text-sm text-blue-800">
                      {result.speaker} → {result.folderName} ({result.reason})
                    </div>
                  ))}
                </div>
              </div>
            )}

            {results.folderResults.errors.length > 0 && (
              <div>
                <h4 className="font-medium text-red-600 mb-2">❌ Errors ({results.folderResults.errors.length})</h4>
                <div className="max-h-32 overflow-y-auto bg-red-50 rounded p-2">
                  {results.folderResults.errors.map((result, index) => (
                    <div key={index} className="text-sm text-red-800">
                      {result.speaker} → {result.error}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {cleanupResults && (
          <div className="space-y-4 mt-6 p-4 border rounded-lg bg-muted/30">
            <h3 className="font-medium text-foreground">Cleanup Analysis Results</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{cleanupResults.results?.kept?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Proper Folders</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{cleanupResults.results?.mappings?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Need Mapping</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{cleanupResults.results?.duplicates?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Duplicates</div>
              </div>
            </div>

            {cleanupResults.results?.kept?.length > 0 && (
              <div>
                <h4 className="font-medium text-green-600 mb-2">✅ Properly Named Folders</h4>
                <div className="max-h-32 overflow-y-auto bg-green-50 rounded p-2">
                  {cleanupResults.results.kept.map((folder: string, index: number) => (
                    <div key={index} className="text-sm text-green-800">{folder}</div>
                  ))}
                </div>
              </div>
            )}

            {cleanupResults.results?.mappings?.length > 0 && (
              <div>
                <h4 className="font-medium text-blue-600 mb-2">🔄 Folders That Can Be Mapped</h4>
                <div className="max-h-32 overflow-y-auto bg-blue-50 rounded p-2">
                  {cleanupResults.results.mappings.map((mapping: any, index: number) => (
                    <div key={index} className="text-sm text-blue-800">
                      "{mapping.oldName}" → "{mapping.newName}" ({mapping.speakerName})
                    </div>
                  ))}
                </div>
                <Alert className="mt-2 border-blue-200 bg-blue-50">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-800">
                    These folders contain audio files and should be renamed to match speaker names. 
                    Contact your developer to implement the folder renaming functionality.
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {cleanupResults.results?.duplicates?.length > 0 && (
              <div>
                <h4 className="font-medium text-orange-600 mb-2">⚠️ Duplicate/Unknown Folders</h4>
                <div className="max-h-32 overflow-y-auto bg-orange-50 rounded p-2">
                  {cleanupResults.results.duplicates.map((folder: string, index: number) => (
                    <div key={index} className="text-sm text-orange-800">{folder}</div>
                  ))}
                </div>
                <Alert className="mt-2 border-orange-200 bg-orange-50">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <AlertDescription className="text-orange-800">
                    These folders don't match any current speakers. You can safely delete them using the delete button next to each folder.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};