export interface S3UploaderResult {
  success: boolean;
  error?: string;
}

export async function s3Uploader(
  preSignedUrl: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<S3UploaderResult> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open('PUT', preSignedUrl, true);
    xhr.setRequestHeader('Content-Type', file.type);

    // Track upload progress
    xhr.upload.onprogress = event => {
      if (event.lengthComputable && onProgress) {
        const progress = (event.loaded / event.total) * 100;
        onProgress(progress);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        resolve({ success: true });
      } else {
        reject({ success: false, error: xhr.statusText });
      }
    };

    // Handle errors
    xhr.onerror = () => {
      reject({ success: false, error: 'Network error' });
    };

    xhr.send(file);
  });
}
