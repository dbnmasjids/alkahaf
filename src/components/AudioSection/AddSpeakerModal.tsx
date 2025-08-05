import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface AddSpeakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpeakerAdded: () => void;
}

const colorOptions = [
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'purple', label: 'Purple' },
  { value: 'orange', label: 'Orange' },
  { value: 'red', label: 'Red' },
  { value: 'teal', label: 'Teal' },
  { value: 'indigo', label: 'Indigo' },
  { value: 'pink', label: 'Pink' },
  { value: 'cyan', label: 'Cyan' },
  { value: 'amber', label: 'Amber' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'violet', label: 'Violet' },
  { value: 'rose', label: 'Rose' },
  { value: 'sky', label: 'Sky' },
  { value: 'lime', label: 'Lime' },
  { value: 'fuchsia', label: 'Fuchsia' },
  { value: 'slate', label: 'Slate' },
  { value: 'stone', label: 'Stone' },
];

export const AddSpeakerModal: React.FC<AddSpeakerModalProps> = ({
  isOpen,
  onClose,
  onSpeakerAdded
}) => {
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    initials: '',
    color: 'blue'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generateFolderName = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .trim();
  };

  const generateInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 3); // Max 3 characters
  };

  const handleNameChange = (name: string) => {
    setFormData(prev => ({
      ...prev,
      name,
      initials: generateInitials(name)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!formData.name.trim()) {
        toast.error('Speaker name is required');
        return;
      }

      const folderName = generateFolderName(formData.name);

      // Insert speaker into database
      const { data, error } = await supabase
        .from('speakers')
        .insert([{
          name: formData.name.trim(),
          specialty: formData.specialty.trim() || null,
          initials: formData.initials.trim(),
          color: formData.color,
          folder_name: folderName
        }])
        .select()
        .single();

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          toast.error('A speaker with this name already exists');
        } else {
          toast.error(`Failed to add speaker: ${error.message}`);
        }
        return;
      }

      // Create folder in Supabase storage
      try {
        const { data: functionData, error: functionError } = await supabase.functions
          .invoke('create-speaker-folder', {
            body: { folderName }
          });

        if (functionError) {
          console.warn('Failed to create folder, but speaker was added:', functionError);
          toast.success('Speaker added successfully (folder will be created when first audio is uploaded)');
        } else {
          toast.success('Speaker and folder created successfully!');
        }
      } catch (folderError) {
        console.warn('Folder creation failed, but speaker was added:', folderError);
        toast.success('Speaker added successfully (folder will be created when first audio is uploaded)');
      }

      // Reset form
      setFormData({
        name: '',
        specialty: '',
        initials: '',
        color: 'blue'
      });

      // Notify parent component
      onSpeakerAdded();
      onClose();

    } catch (error) {
      console.error('Error adding speaker:', error);
      toast.error('Failed to add speaker');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: '',
        specialty: '',
        initials: '',
        color: 'blue'
      });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Speaker</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Speaker Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., Moulana Ahmed Khan"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialty">Specialty</Label>
            <Input
              id="specialty"
              value={formData.specialty}
              onChange={(e) => setFormData(prev => ({ ...prev, specialty: e.target.value }))}
              placeholder="e.g., Islamic Scholar, Hadith Expert"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="initials">Initials</Label>
            <Input
              id="initials"
              value={formData.initials}
              onChange={(e) => setFormData(prev => ({ ...prev, initials: e.target.value.toUpperCase() }))}
              placeholder="Auto-generated from name"
              maxLength={3}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="color">Color Theme</Label>
            <Select
              value={formData.color}
              onValueChange={(value) => setFormData(prev => ({ ...prev, color: value }))}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {colorOptions.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    <div className="flex items-center gap-2">
                      <div 
                        className={`w-4 h-4 rounded-full bg-${color.value}-500`}
                      />
                      {color.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding...' : 'Add Speaker'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};