import {
  BeakerIcon,
  ClipboardDocumentCheckIcon,
  EnvelopeIcon,
  HomeIcon,
  UserIcon,
} from '@heroicons/react/24/outline'

const listMenu = [
  {
    title: 'Home',
    href: '#home',
    icon: HomeIcon,
  },
  {
    title: 'About',
    href: '#about',
    icon: UserIcon,
  },
  {
    title: 'Experience',
    href: '#experience',
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: 'Projects',
    href: '#projects',
    icon: BeakerIcon,
  },
  {
    title: 'Contact',
    href: '#contact',
    icon: EnvelopeIcon,
  },
]

const sideTitle = {
  title: 'Fikri Abdul Rahman',
  icon: 'logo.svg',
}

export default {
  listMenu,
  sideTitle,
}
