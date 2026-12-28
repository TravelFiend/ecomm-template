import { getCurrentUser } from '@/_dal/session.server';
import AccountPWReset from './AccountPWReset';

export default async function AccountSettingsPage() {
  const user = await getCurrentUser({
    withFullUser: true,
    redirectIfNotFound: true
  });

  return (
    <>
      {/* TODO: implement the remaining account settings things */}
      <p>ACCOUNT SETTINGS (update info, change password, etc)</p>
      <p>{`${user.id} - ${user.role}`}</p>

      <div className="w-1/2">
        <AccountPWReset />
      </div>
    </>
  );
}
