import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="py-12 sm:py-16">
            <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <header className="text-center space-y-6">
                    <div className="flex justify-center gap-2">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-24" />
                    </div>
                    <Skeleton className="h-12 w-3/4 mx-auto" />
                    <div className="flex justify-center gap-6">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-5 w-40" />
                    </div>
                </header>

                <Skeleton className="mt-8 aspect-video w-full rounded-lg" />

                <div className="mt-8 space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-5/6" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                </div>
            </div>
        </div>
    );
}
