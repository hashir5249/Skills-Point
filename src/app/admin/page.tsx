"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { MOCK_PURCHASE_REQUESTS } from '@/lib/mock-data';
import type { PurchaseRequest } from '@/lib/types';
import { Shield, Check } from "lucide-react";

export default function AdminPage() {
    const [requests, setRequests] = useState<PurchaseRequest[]>(MOCK_PURCHASE_REQUESTS);
    const { toast } = useToast();

    const handleApprove = (requestId: string) => {
        const requestToApprove = requests.find(r => r.id === requestId);
        
        // Simulate API call and state update
        setRequests(prevRequests => prevRequests.filter(req => req.id !== requestId));
        
        if (requestToApprove) {
            toast({
                title: "Request Approved!",
                description: `${requestToApprove.userName}'s purchase of "${requestToApprove.courseName}" has been approved.`,
            });
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Shield className="h-8 w-8 text-primary" />
                <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
            </div>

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
                                            <Button size="sm" onClick={() => handleApprove(request.id)}>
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
        </div>
    );
}
