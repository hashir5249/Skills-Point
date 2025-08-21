
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { PurchaseRequest, Course, User, Module, Lesson, Banner } from '@/lib/types';
import { Shield, Check, PlusCircle, MoreHorizontal, Trash2, Edit, Users, BookCopy, Hourglass, BarChart2, Film, Image as ImageIcon, MenuSquare, Video, KeyRound, Presentation } from "lucide-react";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import Link from 'next/link';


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
                <Label htmlFor="price">Price (PKR)</Label>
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

    const handleLessonChange = (moduleId: string, lessonId: string, field: 'title', value: string) => {
        setModules(modules.map(m => 
            m.id === moduleId 
            ? { ...m, lessons: m.lessons.map(l => l.id === lessonId ? {...l, [field]: value} : l) }
            : m
        ));
    };

    const handleVideoFileChange = (moduleId: string, lessonId: string, file: File | null) => {
        if (!file) return;
        const videoUrl = URL.createObjectURL(file);
         setModules(modules.map(m => 
            m.id === moduleId 
            ? { ...m, lessons: m.lessons.map(l => l.id === lessonId ? {...l, videoUrl: videoUrl, videoFileName: file.name } : l) }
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
                                                    type="file"
                                                    accept="video/*"
                                                    onChange={e => handleVideoFileChange(module.id, lesson.id, e.target.files ? e.target.files[0] : null)}
                                                    className="w-full text-sm"
                                                />
                                            </div>
                                             {lesson.videoFileName && (
                                                <span className='text-xs text-muted-foreground truncate max-w-24' title={lesson.videoFileName}>{lesson.videoFileName}</span>
                                            )}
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

const PermissionsManager = () => {
    const { courses, users, setUsers } = useAppContext();
    const { toast } = useToast();
    const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
    const [newUserEmail, setNewUserEmail] = useState('');

    const usersWithAccess = users.filter(user => 
        selectedCourseId && user.courses.some(c => c.courseId === selectedCourseId)
    );

    const handleGrantAccess = () => {
        if (!selectedCourseId) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please select a course first.' });
            return;
        }
        if (!newUserEmail) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please enter a user email.' });
            return;
        }

        const userExists = users.some(u => u.email === newUserEmail);
        if (!userExists) {
            toast({ variant: 'destructive', title: 'User not found', description: `No user with email ${newUserEmail} exists.` });
            return;
        }

        let wasAccessGranted = false;

        const updatedUsers = users.map(user => {
            if (user.email === newUserEmail) {
                const alreadyHasCourse = user.courses.some(c => c.courseId === selectedCourseId);
                if (alreadyHasCourse) {
                    toast({ title: 'Access Already Exists', description: `${user.name} already has access to this course.`});
                    return user;
                }
                wasAccessGranted = true;
                return {
                    ...user,
                    courses: [
                        ...user.courses,
                        {
                            courseId: selectedCourseId,
                            purchaseDate: new Date().toISOString().split('T')[0],
                            status: 'approved' as const,
                        }
                    ]
                };
            }
            return user;
        });

        if (wasAccessGranted) {
            setUsers(updatedUsers);
            const course = courses.find(c => c.id === selectedCourseId);
            toast({ title: 'Access Granted!', description: `Successfully granted access to "${course?.title}" for ${newUserEmail}.` });
            setNewUserEmail('');
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Manage Course Permissions</CardTitle>
                <CardDescription>Grant access to courses for specific users.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>1. Select a Course</Label>
                    <Select onValueChange={setSelectedCourseId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Click to select a course..." />
                        </SelectTrigger>
                        <SelectContent>
                            {courses.map(course => (
                                <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {selectedCourseId && (
                    <>
                    <div className="space-y-4">
                        <div>
                             <Label>2. Grant Access to a New User</Label>
                             <div className="flex items-center gap-2 mt-2">
                                <Input 
                                    type="email" 
                                    placeholder="user@example.com"
                                    value={newUserEmail}
                                    onChange={(e) => setNewUserEmail(e.target.value)}
                                />
                                <Button onClick={handleGrantAccess}>
                                    <Check className="mr-2 h-4 w-4" /> Grant Access
                                </Button>
                             </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold">Users with Access</h3>
                        <div className="border rounded-md">
                        {usersWithAccess.length > 0 ? (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {usersWithAccess.map(user => (
                                        <TableRow key={user.email}>
                                            <TableCell>{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                         ) : (
                            <div className="text-center p-4 text-sm text-muted-foreground">
                                No users have access to this course yet.
                            </div>
                         )}
                         </div>
                    </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}

const BannerForm = ({ banner, onSave, onCancel }: { banner?: Banner | null, onSave: (banner: Banner) => void, onCancel: () => void }) => {
    const [title, setTitle] = useState(banner?.title || '');
    const [buttonText, setButtonText] = useState(banner?.buttonText || '');
    const [buttonLink, setButtonLink] = useState(banner?.buttonLink || '');
    const [bannerFile, setBannerFile] = useState<File | null>(null);

    const handleSubmit = () => {
        const bannerData: Banner = {
            id: banner?.id || `b${Date.now()}`,
            title,
            buttonText,
            buttonLink,
            imageUrl: banner?.imageUrl || (bannerFile ? URL.createObjectURL(bannerFile) : 'https://placehold.co/1200x400.png'),
            dataAiHint: banner?.dataAiHint || 'promotion offer',
        };
        onSave(bannerData);
    };

    return (
        <div className="grid gap-4 py-4">
            <div className="grid gap-2">
                <Label htmlFor="title">Banner Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. New Year Sale!" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="buttonText">Button Text</Label>
                <Input id="buttonText" value={buttonText} onChange={(e) => setButtonText(e.target.value)} placeholder="e.g. Shop Now" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="buttonLink">Button Link</Label>
                <Input id="buttonLink" value={buttonLink} onChange={(e) => setButtonLink(e.target.value)} placeholder="e.g. /courses/c1" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="banner-image">Banner Image</Label>
                 <Input id="banner-image" type="file" accept="image/*" onChange={(e) => setBannerFile(e.target.files ? e.target.files[0] : null)} />
                 {bannerFile && <p className="text-sm text-muted-foreground">Selected: {bannerFile.name}</p>}
                {banner?.imageUrl && !bannerFile && <p className="text-sm text-muted-foreground">Current image is set.</p>}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Banner</Button>
            </DialogFooter>
        </div>
    );
};

const BannersManager = () => {
    const { banners, setBanners } = useAppContext();
    const { toast } = useToast();
    const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

    const handleSaveBanner = (banner: Banner) => {
        if (editingBanner) {
            setBanners(banners.map(b => b.id === banner.id ? banner : b));
            toast({ title: "Banner Updated!", description: `"${banner.title}" has been successfully updated.` });
        } else {
            setBanners([...banners, banner]);
            toast({ title: "Banner Added!", description: `"${banner.title}" has been successfully created.` });
        }
        setIsBannerDialogOpen(false);
        setEditingBanner(null);
    };

    const handleDeleteBanner = (bannerId: string) => {
        const bannerToDelete = banners.find(b => b.id === bannerId);
        if (bannerToDelete) {
            setBanners(banners.filter(b => b.id !== bannerId));
            toast({ title: "Banner Deleted", description: `"${bannerToDelete.title}" has been removed.`, variant: "destructive" });
        }
    };
    
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-2xl">Manage Home Banners</CardTitle>
                    <CardDescription>Add, edit, or delete promotional banners.</CardDescription>
                </div>
                <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={() => { setEditingBanner(null); setIsBannerDialogOpen(true); }}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Banner
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>{editingBanner ? 'Edit Banner' : 'Add New Banner'}</DialogTitle>
                        </DialogHeader>
                        <BannerForm
                            banner={editingBanner}
                            onSave={handleSaveBanner}
                            onCancel={() => { setIsBannerDialogOpen(false); setEditingBanner(null); }}
                        />
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Button Text</TableHead>
                            <TableHead>Button Link</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {banners.map(banner => (
                            <TableRow key={banner.id}>
                                <TableCell className="font-medium">{banner.title}</TableCell>
                                <TableCell>{banner.buttonText}</TableCell>
                                <TableCell>
                                    <Link href={banner.buttonLink} className='text-primary hover:underline' target='_blank'>
                                        {banner.buttonLink}
                                    </Link>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => { setEditingBanner(banner); setIsBannerDialogOpen(true); }}>
                                                <Edit className="mr-2 h-4 w-4" /> Edit
                                            </DropdownMenuItem>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive hover:!text-destructive focus:!text-destructive">
                                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                    </DropdownMenuItem>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This will permanently delete the banner "{banner.title}".
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDeleteBanner(banner.id)} className="bg-destructive hover:bg-destructive/90">Continue</AlertDialogAction>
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
    );
}

export default function AdminPage() {
    const { 
        courses, 
        setCourses, 
        users, 
    } = useAppContext();
    
    const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [managingContentCourse, setManagingContentCourse] = useState<Course | null>(null);


    const { toast } = useToast();
    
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

            <Tabs defaultValue="dashboard" className='w-full'>
                <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="dashboard"><BarChart2 className="mr-2 h-4 w-4" /> Dashboard</TabsTrigger>
                    <TabsTrigger value="courses"><BookCopy className="mr-2 h-4 w-4" /> Courses</TabsTrigger>
                    <TabsTrigger value="banners"><Presentation className="mr-2 h-4 w-4" /> Banners</TabsTrigger>
                    <TabsTrigger value="users"><Users className="mr-2 h-4 w-4" /> Users</TabsTrigger>
                    <TabsTrigger value="permissions"><KeyRound className="mr-2 h-4 w-4" /> Permissions</TabsTrigger>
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
                                <CardTitle className="text-sm font-medium">Active Students</CardTitle>
                                <Hourglass className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                 <div className="text-2xl font-bold">{users.filter(u => u.courses.length > 0).length}</div>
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
                                            <TableCell>PKR {course.price}</TableCell>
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
                
                <TabsContent value="banners" className="mt-6">
                    <BannersManager />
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

                <TabsContent value="permissions" className="mt-6">
                    <PermissionsManager />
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
