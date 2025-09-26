"use client";
import { useState, useEffect } from "react";
import ContactBar from "@/components/ContactBar";
import DelayedPopup from "@/components/DelayedPopup";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { TooltipProvider } from "@/components/ui/tooltip";

const AppClientShell = () => {
  const [showForm, setShowForm] = useState(false);
  const [showFormIcon, setShowFormIcon] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (
        scrollTop / docHeight >= 0.15 &&
        !localStorage.getItem("vsource_form_submitted")
      ) {
        setShowForm(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <TooltipProvider>
      <ContactBar />
      <ScrollToTopButton
        showFormIcon={showFormIcon}
        onFormIconClick={() => {
          setShowForm(true);
          setShowFormIcon(false);
        }}
      />
      {showForm && (
        <DelayedPopup
          onMinimize={() => {
            setShowForm(false);
            setShowFormIcon(true);
          }}
        />
      )}
    </TooltipProvider>
  );
};

export default AppClientShell;
