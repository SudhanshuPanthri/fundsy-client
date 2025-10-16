"use client";

import { UploadButton } from "@/src/utils/uploadthing";
import userSession from "@/store/store";

type UploadProps = {
    onUploadComplete: (url: string, email: string) => void;
}

const Uploader = ({ onUploadComplete }: UploadProps) => {
    const email = userSession.getState().user?.Email || "";

    return (
        <UploadButton
            endpoint="imageUploader"
            headers={{
                "x-user-email": email,
            }}
            onClientUploadComplete={(res) => {
                onUploadComplete(res[0].serverData.fileUrl, res[0].serverData.uploadedBy);
                alert("Upload Completed");
            }}
            onUploadError={(error: Error) => {
                alert(`ERROR! ${error.message}`);
            }}
        />
    );
}

export default Uploader;