'use client';

import * as React from 'react';
import { Check, Globe } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া' },
];

export function LanguageSelector() {
  const [selectedLang, setSelectedLang] = React.useState('en');
  const { toast } = useToast();

  React.useEffect(() => {
    const storedLang = localStorage.getItem('selectedLanguage');
    if (storedLang && languages.some(l => l.code === storedLang)) {
      setSelectedLang(storedLang);
    }
  }, []);

  const handleSelect = (langCode: string) => {
    if (langCode === selectedLang) return;
    setSelectedLang(langCode);
    localStorage.setItem('selectedLanguage', langCode);
    const selectedLanguage = languages.find(l => l.code === langCode);
    toast({
      title: 'Language Switched',
      description: `The website language has been set to ${selectedLanguage?.name}.`,
    });
    // In a real app, you would trigger the i18n library to change the language here.
    // e.g., router.push(pathname, { locale: langCode });
  };

  return (
    <DropdownMenu>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
                <span className="sr-only">Select Language</span>
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Select Language</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Select a language</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={selectedLang} onValueChange={handleSelect}>
            {languages.map((lang) => (
                <DropdownMenuRadioItem key={lang.code} value={lang.code}>
                    {lang.name} {lang.native && <span className="ml-auto text-muted-foreground">{lang.native}</span>}
                </DropdownMenuRadioItem>
            ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
