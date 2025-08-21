
export type CourseStatus = 'pending' | 'approved';

export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  videoFileName?: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  imageUrl: string;
  dataAiHint: string;
  modules: Module[];
}

export interface UserCourse {
  courseId: string;
  purchaseDate: string;
  status: CourseStatus;
}

export interface User {
  name: string;
  email: string;
  courses: UserCourse[];
}

export interface PurchaseRequest {
  id:string;
  userId: string;
  userName: string;
  userEmail: string;
  courseId: string;
  courseName: string;
  requestDate: string;
}

export interface Banner {
    id: string;
    title: string;
    imageUrl: string;
    dataAiHint: string;
    buttonText: string;
    buttonLink: string;
}
    
