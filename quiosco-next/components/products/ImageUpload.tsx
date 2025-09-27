"use client"

import { getImagePath } from "@/src/utils"
import { CldUploadWidget } from "next-cloudinary"
import Image from "next/image"
import { useState } from "react"
import { TbPhotoPlus } from "react-icons/tb"

type ImageUploadProps = {
    image?: string
}

export default function ImageUpload({ image }: ImageUploadProps) {
    const [imageUrl, setImageUrl] = useState('')

    return (
        <CldUploadWidget
            onSuccess={(result, {widget}) => {
                if(result.event === 'success'){-
                    widget.close()
                    //@ts-ignore
                    setImageUrl(result.info.secure_url)
                }
            }}
            uploadPreset="quiosco"
            options={{
                maxFiles: 1
            }}
        >
            {({open}) => (
                <>
                    <div className="space-y-2">
                        <label className="text-slate-800">Upload image</label>
                        <div 
                            className="relative cursor-pointer hover:opacity-70 transition p-10 border-neutral-300 flex flex-col items-center justify-center gap-4 text-neutral-300 bg-slate-100"
                            onClick={() => open()}
                        >
                            <TbPhotoPlus
                                size={50}
                            />
                            <p className="text-lg font-semibold">Add image</p>

                            {imageUrl && (
                                <div className="absolute inset-0 w-full h-full">
                                    <Image
                                        fill
                                        style={{objectFit: 'contain'}}
                                        src={imageUrl}
                                        alt="Product Image"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {image && !imageUrl && (
                        <div className="space-y-4">
                            <label>Actual image</label>
                            <div className="relative w-64 h-64">
                                <Image
                                    fill
                                    style={{objectFit: 'contain'}}
                                    src={getImagePath(image)}
                                    alt="Current Product Image"
                                />
                            </div>
                        </div>
                    )}

                    <input
                        type="hidden"
                        name="image"
                        value={image ? image : imageUrl}
                    />
                </>
            )}
        </CldUploadWidget>
    )
}