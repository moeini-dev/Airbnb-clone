'use client';

import dynamic from 'next/dynamic';
// import {PuffLoader} from 'react-spinners';

function Loader() {

  const PuffLoader = dynamic(() => import('react-spinners').then((component) => component.PuffLoader), {ssr: false});
  
  return(
    <div className="
      flex
      flex-col
      justify-center
      items-center
      h-[50vh]
    ">

      <PuffLoader color="#f43f5e"/>
    </div>
  );
}

export default Loader;