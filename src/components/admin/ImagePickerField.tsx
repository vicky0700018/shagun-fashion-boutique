import { useRef, useState, type ChangeEvent } from "react";

import { Icon } from "@/components/site/Icon";
import { SmartImage } from "@/components/site/SmartImage";
import { fileToDataUrl } from "@/store/image";

import { PRESET_IMAGES } from "./adminTypes";

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  aspectClass?: string;
  maxSide?: number;
}

export function ImagePickerField({
  label,
  value,
  onChange,
  aspectClass = "aspect-[3/4]",
  maxSide = 900,
}: ImagePickerFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [showPresets, setShowPresets] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const dataUrl = await fileToDataUrl(file, maxSide);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <span className="block text-sm font-medium text-foreground">{label}</span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <SmartImage
          src={value}
          alt={label}
          className={`w-28 shrink-0 rounded-sm border border-border ${aspectClass}`}
        />
        <div className="min-w-0 flex-1 space-y-2.5">
          <input
            type="text"
            className="field"
            value={value}
            onChange={(e) => {
              setError("");
              onChange(e.target.value);
            }}
            placeholder="/images/product-01-printed-kurti.jpg"
          />
          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="btn-outline px-3! py-2! text-[0.7rem]!"
            >
              <Icon name="upload" className="h-3.5 w-3.5" />
              {uploading ? "Processing…" : "Upload Image"}
            </button>
            <button
              type="button"
              onClick={() => setShowPresets((v) => !v)}
              className="rounded-sm border border-border bg-secondary/70 px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-primary hover:bg-secondary"
            >
              <Icon name="image" className="mr-1.5 inline h-3.5 w-3.5" />
              {showPresets ? "Hide Store Photos" : "Choose Store Photo"}
            </button>
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <p className="text-xs text-muted-foreground">
            Upload from device (saved in browser demo storage) or choose a local store photo.
          </p>
        </div>
      </div>

      {showPresets && (
        <div className="max-h-60 overflow-y-auto rounded-md border border-border bg-secondary/40 p-3">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {PRESET_IMAGES.map((preset) => (
              <button
                key={preset.path}
                type="button"
                onClick={() => {
                  onChange(preset.path);
                  setShowPresets(false);
                }}
                className={`group overflow-hidden rounded-sm border text-left transition-colors ${
                  value === preset.path
                    ? "border-gold ring-2 ring-gold/40"
                    : "border-border hover:border-primary"
                }`}
              >
                <SmartImage src={preset.path} alt={preset.label} className="aspect-square" />
                <span className="block truncate px-1.5 py-1 text-[0.65rem] text-foreground">
                  {preset.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
