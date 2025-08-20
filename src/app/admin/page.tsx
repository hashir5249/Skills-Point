
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { PurchaseRequest, Course, User } from '@/lib/types';
import { Shield, Check, PlusCircle, MoreHorizontal, Trash2, Edit, Users, BookCopy, Hourglass, BarChart2, Film } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAppContext } from '@/hooks/use-app-context';


const CourseForm = ({ course, onSave, onCancel }: { course?: Course | null, onSave: (course: Course) => void, onCancel: () => void }) => {
    const [title, setTitle] = useState(course?.title || '');
    const [description, setDescription] = useState(course?.description || '');
    const [price, setPrice] = useState(course?.price || 0);
    const [videoFile, setVideoFile] = useState<File | null>(null);

    const handleSubmit = () => {
        // In a real app, you would handle the video upload here.
        if (videoFile) {
            console.log("Uploading video:", videoFile.name);
        }

        const courseData: Course = {
            id: course?.id || `c${Date.now()}`,
            title,
            description,
            price,
            videoUrl: course?.videoUrl || (videoFile ? `/${videoFile.name}`: ''),
            longDescription: course?.longDescription || description,
            imageUrl: course?.imageUrl || 'https://placehold.co/600x400.png',
            dataAiHint: course?.dataAiHint || 'abstract',
            modules: course?.modules || [],
        };
        onSave(courseData);
    }

    return (
        <div className="grid gap-4 py-4">
            <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Advanced React" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A brief summary of the course." />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="video">Course Video</Label>
                <div className="flex items-center gap-2">
                    <Input id="video" type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files ? e.target.files[0] : null)} className="flex-grow"/>
                    <Film className="h-5 w-5 text-muted-foreground" />
                </div>
                {videoFile && <p className="text-sm text-muted-foreground">Selected: {videoFile.name}</p>}
                {course?.videoUrl && !videoFile && <p className="text-sm text-muted-foreground">Current video: {course.videoUrl}</p>}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Course</Button>
            </DialogFooter>
        </div>
    )
}

export default function AdminPage() {
    const { 
        courses, 
        setCourses, 
        users, 
        setUsers,
        requests,
        setRequests 
    } = useAppContext();
    
    const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);

    const { toast } = useToast();

    const handleApproveRequest = (requestId: string) => {
        const requestToApprove = requests.find(r => r.id === requestId);
        if (!requestToApprove) return;

        // 1. Find the user and add the course to their purchased list
        const updatedUsers = users.map(user => {
            if (user.email === requestToApprove.userEmail) {
                // Avoid adding duplicate courses
                const alreadyHasCourse = user.courses.some(c => c.courseId === requestToApprove.courseId);
                if (alreadyHasCourse) return user;
                
                return {
                    ...user,
                    courses: [
                        ...user.courses,
                        {
                            courseId: requestToApprove.courseId,
                            purchaseDate: new Date().toISOString().split('T')[0],
                            status: 'approved' as const
                        }
                    ]
                };
            }
            return user;
        });
        setUsers(updatedUsers);

        // 2. Remove the request from the pending list
        setRequests(prevRequests => prevRequests.filter(req => req.id !== requestId));
        
        toast({
            title: "Request Approved!",
            description: `${requestToApprove.userName}'s purchase of "${requestToApprove.courseName}" has been approved.`,
        });
    };
    
    const handleSaveCourse = (course: Course) => {
        if(editingCourse) {
            setCourses(courses.map(c => c.id === course.id ? course : c));
            toast({ title: "Course Updated!", description: `"${course.title}" has been successfully updated.` });
        } else {
            setCourses([...courses, course]);
            toast({ title: "Course Added!", description: `"${course.title}" has been successfully created.` });
        }
        setIsCourseDialogOpen(false);
        setEditingCourse(null);
    }

    const handleDeleteCourse = (courseId: string) => {
        const courseToDelete = courses.find(c => c.id === courseId);
        if(courseToDelete) {
            setCourses(courses.filter(c => c.id !== courseId));
            toast({ title: "Course Deleted", description: `"${courseToDelete.title}" has been removed.`, variant: "destructive" });
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Shield className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
                </div>
            </div>

            <Tabs defaultValue="dashboard">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="dashboard"><BarChart2 className="mr-2 h-4 w-4" /> Dashboard</TabsTrigger>
                    <TabsTrigger value="courses"><BookCopy className="mr-2 h-4 w-4" /> Courses</TabsTrigger>
                    <TabsTrigger value="users"><Users className="mr-2 h-4 w-4" /> Users</TabsTrigger>
                    <TabsTrigger value="requests"><Hourglass className="mr-2 h-4 w-4" /> Requests</TabsTrigger>
                </TabsList>
                
                <TabsContent value="dashboard" className="mt-6">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{users.length}</div>
                            </CardContent>
                        </Card>
                        <Card>
                             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                                <BookCopy className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{courses.length}</div>
                            </CardContent>
                        </Card>
                         <Card>
                             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                                <Hourglass className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{requests.length}</div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="courses" className="mt-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="font-headline text-2xl">Manage Courses</CardTitle>
                                <CardDescription>Add, edit, or delete courses.</CardDescription>
                            </div>
                            <Dialog open={isCourseDialogOpen} onOpenChange={setIsCourseDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button onClick={() => { setEditingCourse(null); setIsCourseDialogOpen(true); }}>
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Add New Course
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[425px]">
                                    <DialogHeader>
                                    <DialogTitle>{editingCourse ? 'Edit Course' : 'Add New Course'}</DialogTitle>
                                    <DialogDescription>
                                        {editingCourse ? 'Update the details for this course.' : 'Fill in the details for the new course.'}
                                    </DialogDescription>
                                    </DialogHeader>
                                    <CourseForm 
                                        course={editingCourse}
                                        onSave={handleSaveCourse}
                                        onCancel={() => { setIsCourseDialogOpen(false); setEditingCourse(null); }}
                                    />
                                </DialogContent>
                            </Dialog>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {courses.map(course => (
                                        <TableRow key={course.id}>
                                            <TableCell className="font-medium">{course.title}</TableCell>
                                            <TableCell>${course.price}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                            <span className="sr-only">Open menu</span>
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => {setEditingCourse(course); setIsCourseDialogOpen(true);}}>
                                                            <Edit className="mr-2 h-4 w-4" /> Edit
                                                        </DropdownMenuItem>
                                                        <AlertDialog>
                                                            <AlertDialogTrigger asChild>
                                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive hover:!text-destructive focus:!text-destructive">
                                                                    <Trash2 className="mr-2 h-4 w-4" /> 
                                                                    Delete
                                                                </DropdownMenuItem>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                    <AlertDialogDescription>
                                                                        This action cannot be undone. This will permanently delete the course "{course.title}".
                                                                    </AlertDialogDescription>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                    <AlertDialogAction onClick={() => handleDeleteCourse(course.id)} className="bg-destructive hover:bg-destructive/90">Continue</AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="users" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">App Users</CardTitle>
                            <CardDescription>List of all registered users.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Courses Purchased</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map(user => (
                                        <TableRow key={user.email}>
                                            <TableCell>{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>{user.courses.length}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="requests" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Course Purchase Requests</CardTitle>
                            <CardDescription>Review and approve pending course purchases.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {requests.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>User</TableHead>
                                            <TableHead>Course</TableHead>
                                            <TableHead>Request Date</TableHead>
                                            <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {requests.map((request) => (
                                            <TableRow key={request.id}>
                                                <TableCell>
                                                    <div className="font-medium">{request.userName}</div>
                                                    <div className="text-sm text-muted-foreground">{request.userEmail}</div>
                                                </TableCell>
                                                <TableCell>{request.courseName}</TableCell>
                                                <TableCell>{request.requestDate}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button size="sm" onClick={() => handleApproveRequest(request.id)}>
                                                        <Check className="mr-2 h-4 w-4" />
                                                        Approve
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center py-10 text-muted-foreground">
                                    <p>No pending requests.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}


    