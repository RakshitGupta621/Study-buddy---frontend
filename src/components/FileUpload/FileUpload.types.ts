export interface FileUploadProps {
  onUploadSuccess: (file: File) => Promise<void> | void;
}