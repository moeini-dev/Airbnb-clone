import withAuth from 'next-auth/middleware';
export default withAuth;

// export {default} from 'next-auth/middleware';

export const config = {
  matcher: [
    '/trips',
    '/reservation',
    '/properties',
    '/favorites'
  ]
};