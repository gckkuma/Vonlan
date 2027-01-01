/**
 * Current leadership per the 2025 Company Profile.
 * Photos supplied for all except the Deputy CEO. (The pre-2025 7-director board is
 * superseded by this team.)
 */
export interface Leader {
  name: string;
  role: string;
  qualifications: string;
  photo?: string; // under /images/team/
  statement?: string;
}

export const LEADERS: Leader[] = [
  {
    name: 'Mr. Rohana Wannigama',
    role: 'Chairman',
    qualifications: 'B.Sc. Eng (Hons), M.Eng, C.Eng, MIE(SL), MSSE(SL), MIE Aust.',
    photo: 'wannigama-v3',
  },
  {
    name: 'Mr. Lalith Adikari',
    role: 'Chief Executive Officer / Director',
    qualifications: 'I.Eng, MIIESL, MECSL',
    photo: 'adikari-v3',
    statement:
      'At Vonlan, we are not just in the business of building structures; we are in the business of shaping the future. A foundation rooted in expertise and a relentless pursuit of quality drives every project we take on.',
  },
  {
    name: 'Mr. Nalin Gilbert',
    role: 'Deputy Chief Executive Officer',
    qualifications: 'B.Sc. Eng, C.Eng MIE(SL), MSc Int.PE(SL), MBA',
    photo: 'gilbert-v3',
    statement:
      'We are diversifying into renewable energy, modular construction, green building and build-operate-transfer projects — building not only structures, but a legacy of environmental responsibility and long-term growth.',
  },
  {
    name: 'Mr. Ranjith Gunatilleke',
    role: 'Director',
    qualifications: 'B.Sc. Eng, C.Eng, MICE(Lond), MIE(SL), MSSE(SL)',
    photo: 'gunatilleke-v3',
  },
  {
    name: 'Mr. Jerad Sriyantha',
    role: 'Director',
    qualifications: 'BBA (sp) (Colombo), ACA',
    photo: 'sriyantha-v3',
  },
  {
    name: 'Mr. Ruwan Liyanage',
    role: 'Director',
    qualifications: 'B.Sc. Eng, C.Eng, FIE(SL), MBA, M.Sc. Eng, M.Sc. (UNESCO-IHE)',
    photo: 'liyanage-v3',
  },
];
