import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { DisplayMode } from "@/hooks/useDisplayMode";

interface ModuleToggleSwitchProps {
  mode: DisplayMode;
  onModeChange: (mode: DisplayMode) => void;
  moduleName: string;
}

const ModuleToggleSwitch = ({ mode, onModeChange, moduleName }: ModuleToggleSwitchProps) => {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg bg-card">
      <div className="space-y-1">
        <Label className="text-sm font-medium">Display Mode</Label>
        <p className="text-xs text-muted-foreground">
          Choose how to display {moduleName} section
        </p>
      </div>
      <div className="flex items-center gap-4">
        <span className={`text-sm ${mode === 'home' ? 'font-medium' : 'text-muted-foreground'}`}>
          Home
        </span>
        <Switch
          checked={mode === 'dedicated'}
          onCheckedChange={(checked) => onModeChange(checked ? 'dedicated' : 'home')}
        />
        <span className={`text-sm ${mode === 'dedicated' ? 'font-medium' : 'text-muted-foreground'}`}>
          Dedicated
        </span>
      </div>
    </div>
  );
};

export default ModuleToggleSwitch;