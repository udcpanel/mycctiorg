// resources/js/Components/dashboard/Settings/MyExam/WarningModal.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface WarningModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: string;
}

export default function WarningModal({ isOpen, onClose, title, message }: WarningModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{message}</p>
                    <div className="mt-6 flex justify-end">
                        <Button onClick={onClose}>I Understand</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
