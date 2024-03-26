'use client'
import { userAppSelector } from '@/redux/store';
import GradientsList from '../components/gradients/GradientsList';

export default function page() {
  const favoriteList = userAppSelector((state) => state.gradients.favoriteList);


  return (
    <div className='page'>
      <GradientsList gradients={favoriteList} />
    </div>
  )
}
