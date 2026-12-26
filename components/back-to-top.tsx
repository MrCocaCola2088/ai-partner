'use client';

import {ArrowUp} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Button} from '@/components/ui/button';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <Button
      type="button"
      size="icon"
      className="fixed right-4 bottom-24 z-40 shadow-2xl max-[700px]:bottom-[calc(6.25rem+env(safe-area-inset-bottom,0px))] max-[700px]:z-[46]"
      onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
    >
      <ArrowUp className="size-4" />
    </Button>
  );
}
