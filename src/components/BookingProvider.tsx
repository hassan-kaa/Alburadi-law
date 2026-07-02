"use client";

import { createContext, useContext, useState, useCallback } from "react";
import BookingModal, { type ServiceOption } from "./BookingModal";

type BookingContextType = {
  open: (serviceType?: string) => void;
  close: () => void;
};

const BookingContext = createContext<BookingContextType>({
  open: () => {},
  close: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export default function BookingProvider({
  children,
  services,
}: {
  children: React.ReactNode;
  services: ServiceOption[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceType, setServiceType] = useState<string | undefined>();

  const open = useCallback((service?: string) => {
    setServiceType(service);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setServiceType(undefined);
  }, []);

  return (
    <BookingContext.Provider value={{ open, close }}>
      {children}
      <BookingModal
        isOpen={isOpen}
        onClose={close}
        defaultService={serviceType}
        services={services}
      />
    </BookingContext.Provider>
  );
}
