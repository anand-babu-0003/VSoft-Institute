import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <>
            <div className="py-16 sm:py-24 bg-background">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
                    <Skeleton className="h-12 w-48 mx-auto" />
                    <Skeleton className="h-12 w-3/4 mx-auto" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-5/6 mx-auto" />
                </div>
            </div>
             <div className="py-16 sm:py-24 bg-secondary">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <Skeleton className="h-10 w-1/2 mx-auto" />
                        <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[...Array(4)].map((_, i) => (
                             <div key={i} className="flex flex-col items-center space-y-3">
                                <Skeleton className="h-32 w-32 rounded-full" />
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                             </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
