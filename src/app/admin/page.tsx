
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { PurchaseRequest, Course, User, Module, Lesson } from '@/lib/types';
import { Shield, Check, PlusCircle, MoreHorizontal, Trash2, Edit, Users, BookCopy, Hourglass, BarChart2, Film, Image as ImageIcon, MenuSquare, Video } from "lucide-react";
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
    AlertDialogTrigger,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';


const CourseForm = ({ course, onSave, onCancel }: { course?: Course | null, onSave: (course: Course) => void, onCancel: () => void }) => {
    const [title, setTitle] = useState(course?.title || '');
    const [description, setDescription] = useState(course?.description || '');
    const [price, setPrice] = useState(course?.price || 0);
    const [bannerFile, setBannerFile] = useState<File | null>(null);

    const handleSubmit = () => {
        // In a real app, you would handle the image upload here.
        if (bannerFile) {
            console.log("Uploading banner:", bannerFile.name);
        }

        const courseData: Course = {
            id: course?.id || `c${Date.now()}`,
            title,
            description,
            price,
            videoUrl: '', // This can be removed or repurposed if not needed
            longDescription: course?.longDescription || description,
            imageUrl: course?.imageUrl || (bannerFile ? URL.createObjectURL(bannerFile) : 'https://placehold.co/600x400.png'),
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
                <Label htmlFor="banner">Course Banner</Label>
                <div className="flex items-center gap-2">
                    <Input id="banner" type="file" accept="image/*" onChange={(e) => setBannerFile(e.target.files ? e.target.files[0] : null)} className="flex-grow"/>
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                </div>
                {bannerFile && <p className="text-sm text-muted-foreground">Selected: {bannerFile.name}</p>}
                {course?.imageUrl && !bannerFile && <p className="text-sm text-muted-foreground">Current banner is set.</p>}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Course</Button>
            </DialogFooter>
        </div>
    )
}

const ManageContentForm = ({ course, onSave, onCancel }: { course: Course, onSave: (modules: Module[]) => void, onCancel: () => void }) => {
    const [modules, setModules] = useState<Module[]>(course.modules);
    const { toast } = useToast();

    const handleAddModule = () => {
        setModules([...modules, { id: `m${Date.now()}`, title: 'New Module', lessons: [] }]);
    };

    const handleDeleteModule = (moduleId: string) => {
        setModules(modules.filter(m => m.id !== moduleId));
    };

    const handleModuleTitleChange = (moduleId: string, newTitle: string) => {
        setModules(modules.map(m => m.id === moduleId ? { ...m, title: newTitle } : m));
    };

    const handleAddLesson = (moduleId: string) => {
        const newLesson: Lesson = { id: `l${Date.now()}`, title: 'New Lesson', videoUrl: '' };
        setModules(modules.map(m => m.id === moduleId ? { ...m, lessons: [...m.lessons, newLesson] } : m));
    };
    
    const handleDeleteLesson = (moduleId: string, lessonId: string) => {
        setModules(modules.map(m => 
            m.id === moduleId 
            ? { ...m, lessons: m.lessons.filter(l => l.id !== lessonId) } 
            : m
        ));
    };

    const handleLessonChange = (moduleId: string, lessonId: string, field: 'title' | 'videoUrl', value: string) => {
        setModules(modules.map(m => 
            m.id === moduleId 
            ? { ...m, lessons: m.lessons.map(l => l.id === lessonId ? {...l, [field]: value} : l) }
            : m
        ));
    };

    const handleSaveContent = () => {
        onSave(modules);
        toast({ title: 'Content Saved', description: `Successfully updated content for "${course.title}".`});
    }

    return (
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>Manage Content for "{course.title}"</DialogTitle>
                <DialogDescription>Add, edit, or delete modules and lessons for this course.</DialogDescription>
            </DialogHeader>
            <div className="py-4 max-h-[60vh] overflow-y-auto pr-2">
                <div className="space-y-4">
                    {modules.map((module) => (
                        <Card key={module.id}>
                            <CardHeader className="flex-row items-center justify-between p-4">
                                <Input 
                                    value={module.title}
                                    onChange={(e) => handleModuleTitleChange(module.id, e.target.value)}
                                    className="text-lg font-semibold border-none shadow-none focus-visible:ring-1 p-1"
                                />
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteModule(module.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive"/>
                                </Button>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <div className="space-y-2">
                                    {module.lessons.map(lesson => (
                                        <div key={lesson.id} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                                            <Input 
                                                value={lesson.title} 
                                                onChange={e => handleLessonChange(module.id, lesson.id, 'title', e.target.value)}
                                                placeholder="Lesson title"
                                                className="flex-grow"
                                            />
                                            <div className="flex items-center gap-2 flex-grow">
                                                <Video className="h-4 w-4 text-muted-foreground" />
                                                <Input 
                                                    value={lesson.videoUrl} 
                                                    onChange={e => handleLessonChange(module.id, lesson.id, 'videoUrl', e.target.value)}
                                                    placeholder="e.g., /videos/lesson1.mp4"
                                                    className="w-full"
                                                />
                                            </div>
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteLesson(module.id, lesson.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive/70"/>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                                <Button variant="outline" size="sm" className="mt-4" onClick={() => handleAddLesson(module.id)}>
                                    <PlusCircle className="mr-2 h-4 w-4"/> Add Lesson
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                 <Button variant="secondary" className="mt-4 w-full" onClick={handleAddModule}>
                    <PlusCircle className="mr-2 h-4 w-4"/> Add Module
                </Button>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={handleSaveContent}>Save Content</Button>
            </DialogFooter>
        </DialogContent>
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
    const [managingContentCourse, setManagingContentCourse] = useState<Course | null>(null);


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

    const handleSaveContent = (courseId: string, modules: Module[]) => {
        setCourses(courses.map(c => c.id === courseId ? { ...c, modules } : c));
        setManagingContentCourse(null);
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
                                        <TableHead>Modules</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {courses.map(course => (
                                        <TableRow key={course.id}>
                                            <TableCell className="font-medium">{course.title}</TableCell>
                                            <TableCell>${course.price}</TableCell>
                                            <TableCell>{course.modules?.length || 0}</TableCell>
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
                                                        <DropdownMenuItem onClick={() => setManagingContentCourse(course)}>
                                                            <MenuSquare className="mr-2 h-4 w-4" /> Manage Content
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

             {managingContentCourse && (
                <Dialog open={!!managingContentCourse} onOpenChange={(isOpen) => !isOpen && setManagingContentCourse(null)}>
                    <ManageContentForm 
                        course={managingContentCourse} 
                        onSave={(modules) => handleSaveContent(managingContentCourse.id, modules)}
                        onCancel={() => setManagingContentCourse(null)}
                    />
                </Dialog>
            )}
        </div>
    );
}
