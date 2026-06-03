

import Link from 'next/link';
import style from './header.module.css';

export default function Header() {
  return (
    <div className={style.headerUtil}>
        <ul>
            <li><Link href="/">Gmail</Link></li>
            <li><Link href="/">이미지</Link></li>
            <li><Link href="/">실험실</Link></li>
            <li><Link href="/">모든메뉴</Link></li>
            <li><Link href="/">사용자정보</Link></li>  {/* 여긴 나중에 state로 관리 */}
        </ul>
    </div>  
  ) 
}