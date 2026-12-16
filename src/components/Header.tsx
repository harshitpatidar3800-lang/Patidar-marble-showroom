'use client';
import Link from 'next/link';
import {useState} from 'react';
import {business} from '@/lib/config';
import {copy,Lang} from '@/lib/i18n';
export default function Header(){const [lang,setLang]=useState<Lang>('en'); const t=copy[lang]; return <><div className="topbar"><div className="wrap">{business.tagline}　|　{business.phoneDisplay}</div></div><header className="wrap nav"><Link href="/" className="brand">PATIDAR<small>MARBLE INDUSTRIES</small></Link><nav className="links"><Link href="/">{t.home}</Link><Link href="/catalogue">{t.catalogue}</Link><Link href="/displays">{t.displays}</Link><Link href="/contact">{t.contact}</Link><button className="btn light" onClick={()=>setLang(lang==='en'?'hi':'en')}>{lang==='en'?'हिंदी':'English'}</button></nav></header></>}
