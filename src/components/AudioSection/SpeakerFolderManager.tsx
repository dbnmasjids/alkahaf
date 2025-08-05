import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Folder, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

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
  const { toast } = useToast();

  const handleBulkCreate = async () => {
    setIsProcessing(true);
    setResults(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('bulk-create-speaker-folders');
      
      if (error) {
        throw new Error(error.message);
      }
      
      setResults(data);
      
      if (data.success) {
        toast({
          title: "Folders Created Successfully",
          description: `Created ${data.summary.foldersCreated} new folders, skipped ${data.summary.foldersSkipped} existing ones`,
        });
      }
    } catch (error) {
      console.error('Failed to create speaker folders:', error);
      toast({
        title: "Error",
        description: `Failed to create folders: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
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

        <Button 
          onClick={handleBulkCreate} 
          disabled={isProcessing}
          className="w-full"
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
      </CardContent>
    </Card>
  );
};