import { useState } from 'react';
import AdminModal from '../AdminModal';
import { Button } from '@/components/ui/button';

export default function AdminModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>관리자 모달 열기</Button>
      <AdminModal
        open={open}
        onOpenChange={setOpen}
        onAuthenticate={(pwd) => {
          console.log('Password:', pwd);
          setOpen(false);
        }}
      />
    </div>
  );
}
