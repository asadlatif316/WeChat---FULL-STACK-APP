import { useAuthStore } from '@/store/useAuthStore';
import { Button } from './ui';
import toast from 'react-hot-toast';
import { IoArrowBack } from 'react-icons/io5';
import { Avatar, AvatarImage, AvatarFallback } from './ui';
import { FiCamera } from 'react-icons/fi';
import { Input } from './ui';
import { FormRow } from '.';
import { useRef, useState } from 'react';
import { useChatStore } from '@/store/useChatStore';

const EditProfile = () => {
  const { user, updateProfile, isUpdating } = useAuthStore();
  const { setActiveTab } = useChatStore();
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be under 2MB');
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImage(base64Image);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    if (selectedImage) {
      formData.set('profilePicture', selectedImage);
    }
    const payload = Object.fromEntries(formData);
    await updateProfile(payload);
  };
  if (!user) return null;
  return (
    <section className="knot-enter px-3 py-5">
      <header className="mb-6 flex items-center gap-3">
        <button type="button" aria-label="Back to profile" onClick={() => setActiveTab('myProfile')} className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/60 hover:bg-accent"><IoArrowBack className="size-5" /></button>
        <div><p className="text-[10px] uppercase tracking-widest text-[var(--brand-lavender)]">Your account</p><h1 className="text-xl font-bold">Edit profile</h1></div>
      </header>
      <div className="flex flex-col items-center rounded-2xl border border-border bg-background/40 p-6">
        <button type="button" aria-label="Change profile picture" onClick={() => fileInputRef.current?.click()} className="relative rounded-full">
          <Avatar className="size-28 border-4 border-card shadow-[0_0_32px_#8b5cf640]">
            <AvatarImage src={selectedImage || user.profilePicture} className="object-cover" />
            <AvatarFallback className="bg-accent text-3xl text-[var(--brand-lavender)]">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 flex size-9 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground"><FiCamera className="size-4" /></span>
        </button>
        <Input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageChange} />
        <p className="mt-4 text-sm font-semibold">Change photo</p>
        <p className="mt-1 text-xs text-muted-foreground">Maximum image size: 2 MB</p>
      </div>
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <FormRow label="Name" name="name" className="h-12 rounded-xl px-4 text-base!" defaultValue={user.name} />
        <FormRow label="About" name="about" className="h-12 rounded-xl px-4 text-base!" defaultValue={user.about} />
        <Button type="submit" size="lg" className="mt-2 h-12 rounded-xl font-semibold" disabled={isUpdating}>{isUpdating ? 'Saving…' : 'Save changes'}</Button>
      </form>
    </section>
  );
};
export default EditProfile;
