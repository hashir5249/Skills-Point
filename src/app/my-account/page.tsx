import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { COURSES, MOCK_USER } from "@/lib/mock-data";
import { User, CheckCircle, Clock } from "lucide-react";

export default function MyAccountPage() {
    const user = MOCK_USER;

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
                            {user.courses.map((userCourse) => {
                                const course = COURSES.find(c => c.id === userCourse.courseId);
                                if (!course) return null;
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
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
