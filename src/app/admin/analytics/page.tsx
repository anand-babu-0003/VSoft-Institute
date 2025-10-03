"use client"
import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useCollection } from "@/firebase/firestore/use-collection"
import { useFirestore } from "@/firebase"
import { useMemoFirebase } from "@/firebase/provider"
import { collection } from "firebase/firestore"
import { useMemo } from "react"
import { Course } from "@/lib/types"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

export default function AnalyticsPage() {
  const firestore = useFirestore()

  const coursesQuery = useMemoFirebase(() => {
    if (!firestore) return null
    return collection(firestore, "courses")
  }, [firestore])
  const { data: courses, isLoading } = useCollection<Course>(coursesQuery)

  const chartData = useMemo(() => {
    if (!courses) return []
    const categoryCount = courses.reduce((acc, course) => {
      acc[course.category] = (acc[course.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(categoryCount).map(([name, value]) => ({ name, value }))
  }, [courses])

  const courseRatings = useMemo(() => {
    if (!courses) return [];
    return courses.map(course => ({ name: course.title, rating: course.rating })).sort((a, b) => b.rating - a.rating).slice(0, 5);
  }, [courses]);

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-3xl font-bold tracking-tight mb-6">Analytics</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Courses per Category</CardTitle>
            <CardDescription>Distribution of courses across different categories.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[300px]">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Rated Courses</CardTitle>
            <CardDescription>Top 5 courses by student ratings.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[300px]">
              <BarChart data={courseRatings} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid horizontal={false} />
                <XAxis type="number" dataKey="rating" />
                <YAxisWithCustomTick dataKey="name" type="category" />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="rating" fill="hsl(var(--primary))" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const YAxisWithCustomTick = (props: any) => {
    const { x, y, payload } = props;
    const truncatedLabel = payload.value.length > 15 ? `${payload.value.substring(0, 15)}...` : payload.value;
    return (
        <g transform={`translate(${x},${y})`}>
            <text x={0} y={0} dy={5} textAnchor="end" fill="#666" fontSize={12}>
                {truncatedLabel}
            </text>
        </g>
    );
};
