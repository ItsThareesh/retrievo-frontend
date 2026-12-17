"use client"

import { useRef } from "react"
import { Camera, Image as ImageIcon } from "lucide-react"

import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"

interface ImageSourceSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void | Promise<void>
  disabled?: boolean
  accept?: string
}

export function ImageSourceSheet({
  open,
  onOpenChange,
  onFileSelect,
  disabled = false,
  accept = "image/*",
}: ImageSourceSheetProps) {
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    await onFileSelect(e)
    e.target.value = ""
  }

  function pick(ref: React.RefObject<HTMLInputElement | null>) {
    ref.current?.click()
    onOpenChange(false)
  }

  return (
    <>
      <BottomSheet open={open} onOpenChange={onOpenChange}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>Add a photo</BottomSheetTitle>
            <BottomSheetDescription>Take a photo or choose from your gallery.</BottomSheetDescription>
          </BottomSheetHeader>
          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-auto w-full flex-col gap-3 py-6"
              disabled={disabled}
              onClick={() => pick(cameraInputRef)}
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-muted">
                <Camera className="size-7 text-foreground" />
              </span>
              <span className="text-sm font-medium">Camera</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-auto w-full flex-col gap-3 py-6"
              disabled={disabled}
              onClick={() => pick(galleryInputRef)}
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-muted">
                <ImageIcon className="size-7 text-foreground" />
              </span>
              <span className="text-sm font-medium">Gallery</span>
            </Button>
          </div>
          <BottomSheetClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              Cancel
            </Button>
          </BottomSheetClose>
        </BottomSheetContent>
      </BottomSheet>

      <input
        ref={cameraInputRef}
        type="file"
        accept={accept}
        capture="environment"
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        onChange={handleChange}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept={accept}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        onChange={handleChange}
      />
    </>
  )
}
