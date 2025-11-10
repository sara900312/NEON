import { useState } from 'react'
import { Button } from '../ui/Button'

export function LanguageToggle() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar')

  return (
    <Button
      type="button"
      variant="secondary"
      className="h-11 rounded-full px-6 text-xs"
      onClick={() => setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'))}
    >
      {language === 'ar' ? 'العربية' : 'English'}
    </Button>
  )
}
