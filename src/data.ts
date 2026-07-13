import { Service, Booking } from './types';

export const SERVICES: Service[] = [
  {
    id: 'classic-1d',
    name: '1D Classic Elegance',
    price: 50,
    duration: '2h 40m',
    description: 'A clean, natural enhancement using a one-to-one technique for timeless beauty.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZSg4G9P0CcagxBAOTaaMptbJ3i_MdM757dmbEwy30xggIhlVnkeNccRN2YN3qBYR_y_78E-usP-kGA7H9DZ_RrImTCF_Iefil8iPwLDkB1OXDzUZ49hb0OiYJNsR1OOLHKmstirSKxx3QTpX8oU21B-CW8XR0BR-6REjmDBxRTpgcnvDgQNbVM6V-seGlucYxwT7s6zg3WB8Tj2BVF6NcPH_-tAICDnzzRgfheTP4bPo0iwjwSApe5Y1wU0Xs2at4_cpzufA_4I1K',
    popular: false,
    category: 'classic'
  },
  {
    id: 'soft-volume',
    name: 'Soft Volume (4D-7D)',
    price: 70,
    duration: '2h 40m',
    description: 'Multi-lash fans create a fluffier, fuller look without losing lightness and comfort.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALF46-88U8WEK4pW_hmiFUn-WwrlRUyHGN4pbmqLopL7-R6tJzyejH09fNU7F1pL0ley8wPHRAmf5YlkMvVJIGUpns2xTEj8OOLEf7zEHehNqr7hRPuXkwA4961ExLvX6higtOU8PJDScTD7qFT7YVbB2czoYrPCejtXGioC6ySfURaIEK_alTy1pac80aMIxqcHdsgYkom8PbahJhnR0H37GmzUBgAokTfzkzUIEdYMASpdWXRPEE9frPwghx0Q71tfw-3faKor45',
    popular: true,
    category: 'volume'
  },
  {
    id: 'mega-volume',
    name: 'Mega Volume',
    price: 95,
    duration: '3h',
    description: 'Our most intense look. Hand-crafted fans for maximum density and a dramatic finish.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYx-IhZhCRcn3xM6SZc9-GedudyrpTpDSm1PbfH4G6NxRe8IpCt9jILOf5LkrTGySzoiwwqL4dmyJxMDHDVrgSF0DUBHPukVVAFUC--6uN4BqSKr99MO4WcXOLB8C_5JMxiTbe6ukAcihsahpkQLRwjZK8i-6VtMsteSqxvGcFah5a7x3IBXQm_vpldoCLg0ExqFzGBxKGnWnVHtrpgoe5klfow22tqLdz4rQmV4c2It1-E8gchTMU8iDRJ3pUePQMP2sdMihnrkLg',
    popular: false,
    category: 'volume'
  },
  {
    id: 'classic-infill',
    name: 'Classic Elegance Infill',
    price: 35,
    duration: '1h 30m',
    description: 'Recommended within 2-3 weeks. We replace shed extensions to restore your classic, clean definition.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZSg4G9P0CcagxBAOTaaMptbJ3i_MdM757dmbEwy30xggIhlVnkeNccRN2YN3qBYR_y_78E-usP-kGA7H9DZ_RrImTCF_Iefil8iPwLDkB1OXDzUZ49hb0OiYJNsR1OOLHKmstirSKxx3QTpX8oU21B-CW8XR0BR-6REjmDBxRTpgcnvDgQNbVM6V-seGlucYxwT7s6zg3WB8Tj2BVF6NcPH_-tAICDnzzRgfheTP4bPo0iwjwSApe5Y1wU0Xs2at4_cpzufA_4I1K',
    popular: false,
    category: 'infills'
  },
  {
    id: 'volume-infill',
    name: 'Soft Volume Infill',
    price: 45,
    duration: '1h 45m',
    description: 'Refresh your soft volume set. We clean up outgrown fans and fill in new gaps for custom fluffiness.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALF46-88U8WEK4pW_hmiFUn-WwrlRUyHGN4pbmqLopL7-R6tJzyejH09fNU7F1pL0ley8wPHRAmf5YlkMvVJIGUpns2xTEj8OOLEf7zEHehNqr7hRPuXkwA4961ExLvX6higtOU8PJDScTD7qFT7YVbB2czoYrPCejtXGioC6ySfURaIEK_alTy1pac80aMIxqcHdsgYkom8PbahJhnR0H37GmzUBgAokTfzkzUIEdYMASpdWXRPEE9frPwghx0Q71tfw-3faKor45',
    popular: false,
    category: 'infills'
  },
  {
    id: 'lash-bath',
    name: 'Organic Lash Foaming Bath',
    price: 15,
    duration: '30m',
    description: 'A luxurious deep tea-tree foaming cleanse to remove makeup residue, maximize extension hygiene and boost glue retention.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX4Wl6m0v4M2plK7o0JgEB5WSQL-Kb_YQhPG6hGfbq6Ln8ADIeE2a7SskTa3VraAOHToqI6LXzgZy1Bh5Rpwn9AgSewdrFp2evqFJVRrkTVvtqgj8WMx9xmZ5aWkkvTt9Bk_xwbMmjkvBLeuRqzUWpFe5ozHWQvQokPZksqJHW8Rumre9oIpXlPofFiXr5Qz6uMIYB7IWPGOmJaQESXnqyygHVBAKIU1Mnv6_8e4UGkrC6FFyTZXKxUDJCtia5Ygn-AObr8F8y5CAp',
    popular: false,
    category: 'care'
  },
  {
    id: 'lash-removal',
    name: 'VIP Lash Removal',
    price: 20,
    duration: '45m',
    description: 'Safe, non-damaging removal using a premium cream dissolver that nourishes your natural lash bed.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX4Wl6m0v4M2plK7o0JgEB5WSQL-Kb_YQhPG6hGfbq6Ln8ADIeE2a7SskTa3VraAOHToqI6LXzgZy1Bh5Rpwn9AgSewdrFp2evqFJVRrkTVvtqgj8WMx9xmZ5aWkkvTt9Bk_xwbMmjkvBLeuRqzUWpFe5ozHWQvQokPZksqJHW8Rumre9oIpXlPofFiXr5Qz6uMIYB7IWPGOmJaQESXnqyygHVBAKIU1Mnv6_8e4UGkrC6FFyTZXKxUDJCtia5Ygn-AObr8F8y5CAp',
    popular: false,
    category: 'care'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-sarah-upcoming',
    serviceId: 'soft-volume',
    serviceName: 'Soft Volume Set',
    servicePrice: 70,
    serviceDuration: '2h 40m',
    date: 'Tuesday, July 14',
    time: '11:30 AM',
    artistName: 'Amalia Vasile',
    artistImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKDPkEDhIG6caQJfTYa-kzS-hTpbN7Vn7qqO6TblFcrjGlz3fy58iNzcUewQ0P-I_aRSZW9ShDZpBWFaSJIi6i6WykddZGwdUEjOX2rc8qyXclK7Aw-kv370r1g-K1vxS4FBGX9F9GzVCbPCJ68Am2twUps_utQxghyTMEzgbF5DJ6vjvVKbLR_xRxBKvhyKw1kbo_jy6zFQPMgK8352mtXHBh-I3iI2aPaRZQoj2haZtj2W9L-VH_yTWm93deODe4ckL7soylEpAn',
    location: 'Sewall Highway, Coventry, CV6 7JD',
    status: 'confirmed',
    depositPaid: 15,
    remainingBalance: 55
  }
];

export const SARAH_PROFILE = {
  name: 'Sarah',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-WMaA-pMU9BL-u3uNyrJEyxanCyhtX8KarFfDC0JfSeQLrIHGT4jpwhcFj-4WF1l5Gbp6GKLfqUNext3fMFeM3ZXq9wTRmKpRTZDLTEAVVJrU-Jb0s8rCufP__8MDv0FLOGtU4I3otDKBc0IE387lxyncroKNI9V48RoLXEid9xfUWUliDYA7mpg0xzowMP-AVhi0Xj__HbGxCmXtNm_6vk26VHx-z2ehJdcI9BhLiUuSeBlD2qw76DRtVOG6ioQNPOqagtHq4D2r',
  tier: 'Gold',
  lashLevel: 'Gold Member',
  rewardPoints: 1250,
  totalSessions: 14
};

export const AFTERCARE_RULES = [
  {
    title: 'Avoid 24h Steam & Water',
    description: 'Allow the premium adhesive to cure fully for maximum retention.'
  },
  {
    title: 'Gentle Daily Brushing',
    description: 'Use your AV Spoolie to keep lashes aligned and tangle-free.'
  },
  {
    title: 'Strictly Oil-Free Only',
    description: 'Oil-based cleansers will break down the lash bond instantly.'
  },
  {
    title: 'Sleep on Your Back',
    description: 'Friction from pillows can twist or rub extensions off prematurely. Silk pillowcases are highly recommended.'
  },
  {
    title: 'Do Not Pull or Rub',
    description: 'Pulling on outgrown extensions can pluck your natural lashes. Let us remove or infill them safely.'
  }
];

export const LAWS = [
  {
    num: '01',
    title: 'Deposits & Booking',
    text: 'All deposits are strictly non-refundable. Your booking is not confirmed until the deposit payment is successfully processed and you receive a confirmation email.'
  },
  {
    num: '02',
    title: 'Rescheduling',
    text: 'Rescheduling is permitted up to 48 hours before your appointment. Failure to do so will result in the loss of your deposit and a new one will be required for a future date.'
  },
  {
    num: '03',
    title: 'Lateness Policy',
    text: 'A 15-minute grace period is allowed. Arriving later than 15 minutes may result in an automatic cancellation or a shortened service time to ensure we remain on schedule.'
  },
  {
    num: '04',
    title: 'Clean Lashes Only',
    text: 'Please arrive with completely clean lashes, free of mascara and oils. Cleaning time will be deducted from your application time if lashes require extensive prepping.'
  }
];
