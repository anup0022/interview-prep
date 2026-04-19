import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import TextToSpeech from './TextToSpeech';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <TextToSpeech />
    </>
  );
}
