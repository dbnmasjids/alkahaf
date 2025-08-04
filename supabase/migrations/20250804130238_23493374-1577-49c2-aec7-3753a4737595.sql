-- Add DELETE policy for notices
CREATE POLICY "Allow public delete on notices" 
ON public.notices 
FOR DELETE 
USING (true);

-- Add UPDATE policy for notices (for expiry functionality)
CREATE POLICY "Allow public update on notices" 
ON public.notices 
FOR UPDATE 
USING (true);