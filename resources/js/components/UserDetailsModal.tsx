import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "@/types";
import { Eye } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";


interface UserDetailsModalProps {
    user: User;
}

export function UserDetailsModal({ user }: UserDetailsModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">User Details</DialogTitle>
                    <DialogDescription>
                        Comprehensive information about the user.
                    </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-full max-h-[calc(90vh-120px)] pr-4">
                    <Card className="border shadow-lg bg-card text-card-foreground">
                        <CardHeader>
                            <CardTitle>User Information</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 py-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">ID:</p>
                                    <p className="text-base font-medium">{user.id}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Student ID:</p>
                                    <p className="text-base font-medium">{user.student_id}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Name:</p>
                                    <p className="text-base font-medium">{user.name}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Email:</p>
                                    <p className="text-base font-medium">{user.email}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Mobile Number:</p>
                                    <p className="text-base font-medium">{user.mobile_number}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Role:</p>
                                    <p className="text-base font-medium">{user.role}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Commission Balance:</p>
                                    <p className="text-base font-medium">{user.commission_balance}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Total Commission Earned:</p>
                                    <p className="text-base font-medium">{user.total_commission_earned}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Created At:</p>
                                    <p className="text-base font-medium">{new Date(user.created_at).toLocaleString()}</p>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-semibold text-muted-foreground">Updated At:</p>
                                    <p className="text-base font-medium">{new Date(user.updated_at).toLocaleString()}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </ScrollArea>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">
                            Close
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
