import { FormEventHandler, useRef, useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import ReactCrop, { Crop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { Camera } from 'lucide-react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import HeadingSmall from '@/components/heading-small';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { type SharedData } from '@/types';

type StudentProfileForm = {
    photo: File | null;
    application_number: string;
    contact_number: string;
    present_address: string;
    permanent_address: string;
    educational_qualification: string;
    occupation: string;
    religion: string;
    nid_type: string;
    nid_or_birth_or_passport: string;
    father_name: string;
    mother_name: string;
    date_of_birth: string;
    age: string;
    gender: string;
    nationality: string;
    preferred_batch_time: string;
    status: string;
    approved_at: string | null;
};

export default function StudentProfileInformation() {
    const { auth } = usePage<SharedData>().props;

    const {
        data: studentData,
        setData: setStudentData,
        post: studentPost,
        errors: studentErrors,
        processing: studentProcessing,
        recentlySuccessful: studentRecentlySuccessful,
    } = useForm<StudentProfileForm>({
        photo: null,
        application_number: auth.user.application?.application_number || '',
        contact_number: auth.user.application?.contact_number || '',
        present_address: auth.user.application?.present_address || '',
        permanent_address: auth.user.application?.permanent_address || '',
        educational_qualification: auth.user.application?.educational_qualification || '',
        occupation: auth.user.application?.occupation || '',
        religion: auth.user.application?.religion || '',
        nid_type: auth.user.application?.nid_type || '',
        nid_or_birth_or_passport: auth.user.application?.nid_or_birth_or_passport || '',
        father_name: auth.user.application?.father_name || '',
        mother_name: auth.user.application?.mother_name || '',
        date_of_birth: auth.user.application?.date_of_birth || '',
        age: auth.user.application?.age?.toString() || '',
        gender: auth.user.application?.gender || '',
        nationality: auth.user.application?.nationality || '',
        preferred_batch_time: auth.user.application?.preferred_batch_time || '',
        status: auth.user.application?.status || '',
        approved_at: auth.user.application?.approved_at || null,
    });

    const [photoPreview, setPhotoPreview] = useState<string | null>(
        auth.user.application?.photo_path ? `/storage/${auth.user.application.photo_path}` : null
    );
    const [showCropModal, setShowCropModal] = useState(false);
    const [crop, setCrop] = useState<Crop>();
    const [completedCrop, setCompletedCrop] = useState<Crop>();
    const imgRef = useRef<HTMLImageElement>(null);
    const previewCanvasRef = useRef<HTMLCanvasElement>(null);

    const submitStudentProfile: FormEventHandler = (e) => {
        e.preventDefault();
        studentPost(route('student.profile.update'), {
            preserveScroll: true,
            forceFormData: true,
        });
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                setPhotoPreview(reader.result as string);
                setShowCropModal(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const onImageLoad = (img: HTMLImageElement) => {
        imgRef.current = img;
        const minSize = Math.min(img.width, img.height);
        setCrop({
            unit: 'px',
            width: minSize,
            height: minSize,
            x: (img.width - minSize) / 2,
            y: (img.height - minSize) / 2,
            aspect: 1,
        });
    };

    const applyCropAndResize = () => {
        if (!completedCrop || !imgRef.current || !previewCanvasRef.current) {
            return;
        }

        const canvas = previewCanvasRef.current;
        const image = imgRef.current;
        const crop = completedCrop;

        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        const ctx = canvas.getContext('2d');
        const pixelRatio = window.devicePixelRatio;

        canvas.width = 300 * pixelRatio;
        canvas.height = 300 * pixelRatio;

        ctx?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        if (ctx) {
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(
                image,
                crop.x * scaleX,
                crop.y * scaleY,
                crop.width * scaleX,
                crop.height * scaleY,
                0,
                0,
                300,
                300
            );
        }

        canvas.toBlob((blob) => {
            if (blob) {
                const file = new File([blob], `profile_photo_${Date.now()}.jpg`, { type: 'image/jpeg' });
                setStudentData('photo', file);
                setPhotoPreview(URL.createObjectURL(file));
                setShowCropModal(false);
            }
        }, 'image/jpeg', 0.9);
    };

    return (
        <section className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Student Profile Information</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={submitStudentProfile} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="photo">Profile Photo</Label>
                                <div className="flex items-center gap-4">
                                    <div className="relative w-24 h-24 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Profile Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                                                <Camera size={32} />
                                            </div>
                                        )}
                                        <label htmlFor="photo-upload" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                                            <Camera size={24} />
                                        </label>
                                        <Input
                                            id="photo-upload"
                                            type="file"
                                            className="hidden"
                                            onChange={handlePhotoChange}
                                            accept="image/*"
                                        />
                                    </div>
                                    <p className="text-sm text-muted-foreground">Upload a new profile picture (max 5MB, JPG/PNG)</p>
                                </div>
                                <InputError className="mt-2" message={studentErrors.photo} />
                            </div>

                            {/* Read-only fields from applications table */}
                            <div className="grid gap-2">
                                <Label htmlFor="application_number">Application Number</Label>
                                <Input
                                    id="application_number"
                                    className="mt-1 block w-full"
                                    value={studentData.application_number}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="father_name">Father's Name</Label>
                                <Input
                                    id="father_name"
                                    className="mt-1 block w-full"
                                    value={studentData.father_name}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="mother_name">Mother's Name</Label>
                                <Input
                                    id="mother_name"
                                    className="mt-1 block w-full"
                                    value={studentData.mother_name}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="date_of_birth">Date of Birth</Label>
                                <Input
                                    id="date_of_birth"
                                    className="mt-1 block w-full"
                                    value={studentData.date_of_birth}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="age">Age</Label>
                                <Input
                                    id="age"
                                    className="mt-1 block w-full"
                                    value={studentData.age}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="gender">Gender</Label>
                                <Input
                                    id="gender"
                                    className="mt-1 block w-full"
                                    value={studentData.gender}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="nationality">Nationality</Label>
                                <Input
                                    id="nationality"
                                    className="mt-1 block w-full"
                                    value={studentData.nationality}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="preferred_batch_time">Preferred Batch Time</Label>
                                <Input
                                    id="preferred_batch_time"
                                    className="mt-1 block w-full"
                                    value={studentData.preferred_batch_time}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="status">Application Status</Label>
                                <Input
                                    id="status"
                                    className="mt-1 block w-full"
                                    value={studentData.status}
                                    readOnly
                                />
                            </div>

                            {studentData.approved_at && (
                                <div className="grid gap-2">
                                    <Label htmlFor="approved_at">Approved At</Label>
                                    <Input
                                        id="approved_at"
                                        className="mt-1 block w-full"
                                        value={new Date(studentData.approved_at).toLocaleDateString()}
                                        readOnly
                                    />
                                </div>
                            )}

                            {/* Editable fields */}
                            <div className="grid gap-2">
                                <Label htmlFor="contact_number">Contact Number</Label>
                                <Input
                                    id="contact_number"
                                    className="mt-1 block w-full"
                                    value={studentData.contact_number}
                                    onChange={(e) => setStudentData('contact_number', e.target.value)}
                                    autoComplete="tel"
                                    placeholder="e.g., 01712345678"
                                />
                                <InputError className="mt-2" message={studentErrors.contact_number} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="present_address">Present Address</Label>
                                <Input
                                    id="present_address"
                                    className="mt-1 block w-full"
                                    value={studentData.present_address}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="permanent_address">Permanent Address</Label>
                                <Input
                                    id="permanent_address"
                                    className="mt-1 block w-full"
                                    value={studentData.permanent_address}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="educational_qualification">Educational Qualification</Label>
                                <Input
                                    id="educational_qualification"
                                    className="mt-1 block w-full"
                                    value={studentData.educational_qualification}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="occupation">Occupation</Label>
                                <Input
                                    id="occupation"
                                    className="mt-1 block w-full"
                                    value={studentData.occupation}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="religion">Religion</Label>
                                <Input
                                    id="religion"
                                    className="mt-1 block w-full"
                                    value={studentData.religion}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="nid_type">NID Type</Label>
                                <Input
                                    id="nid_type"
                                    className="mt-1 block w-full"
                                    value={studentData.nid_type}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="nid_or_birth_or_passport">NID/Birth Certificate/Passport Number</Label>
                                <Input
                                    id="nid_or_birth_or_passport"
                                    className="mt-1 block w-full"
                                    value={studentData.nid_or_birth_or_passport}
                                    readOnly
                                />
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </section>
    );
}
