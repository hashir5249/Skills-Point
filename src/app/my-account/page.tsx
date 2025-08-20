"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { User, CheckCircle, Clock } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import type { User as UserType, UserCourse } from "@/lib/types";
import { useCourses } from "@/hooks/use-courses";

export default function MyAccountPage() {
    const { user: authUser } = useAuth();
    const [user, setUser] = useState<UserType | null>(null);
    const { courses } = useCourses();

    useEffect(() => {
        // In a real app, you'd fetch this data. Here we simulate it.
        if (authUser) {
            setUser({
                name: "Alex Doe", // This would come from your auth user object
                email: authUser.email,
                courses: [ // This would be fetched from your database
                    { courseId: 'c1', purchaseDate: '2023-10-15', status: 'approved' },
                    { courseId: 'c2', purchaseDate: '2023-11-01', status: 'pending' },
                ]
            })
        } else {
            setUser(null);
        }
    }, [authUser]);


    if (!user) {
        return <div className="text-center py-10">Please log in to see your account details.</div>
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <User className="h-8 w-8 text-primary" />
                <h1 className="text-4xl font-bold font-headline">My Account</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Name</p>
                        <p className="text-lg font-semibold">{user.name}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Email</p>
                        <p className="text-lg font-semibold">{user.email}</p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Purchase History</CardTitle>
                    <CardDescription>A record of all your course purchases.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course</TableHead>
                                <TableHead>Purchase Date</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {user.courses.length > 0 ? user.courses.map((userCourse) => {
                                const course = courses.find(c => c.id === userCourse.courseId);
                                // This check is just for mock data, in a real app you'd likely have the course name
                                if (!course) {
                                    return (
                                         <TableRow key={userCourse.courseId}>
                                            <TableCell className="font-medium">Course not found</TableCell>
                                            <TableCell>{userCourse.purchaseDate}</TableCell>
                                            <TableCell>-</TableCell>
                                            <TableCell>
                                                <Badge variant={"secondary"}>
                                                    <Clock className="mr-1 h-3 w-3" />
                                                    <span className="capitalize">{userCourse.status}</span>
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    )
                                };
                                const isApproved = userCourse.status === 'approved';
                                return (
                                    <TableRow key={course.id}>
                                        <TableCell className="font-medium">{course.title}</TableCell>
                                        <TableCell>{userCourse.purchaseDate}</TableCell>
                                        <TableCell>${course.price}</TableCell>
                                        <TableCell>
                                            <Badge variant={isApproved ? "default" : "secondary"}>
                                                {isApproved ? <CheckCircle className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                                                <span className="capitalize">{userCourse.status}</span>
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                );
                            }) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground">No purchase history found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
