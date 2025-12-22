'use client';
// MUI Imports
import Grid from '@mui/material/Grid';

// Component Imports
import ChangePasswordCard from './ChangePasswordCard';
import CreateApiKey from './CreateApiKey';
import { useGetAllIntegrationsQuery } from '@/redux-store/services/integration';

const Security = () => {
  const { data: IntegrationKeys, isLoading, isError } = useGetAllIntegrationsQuery();

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <ChangePasswordCard />
      </Grid>
      {/* <Grid item xs={12}>
        <TwoFactorAuthenticationCard />
      </Grid> */}
      <Grid item xs={12}>
        <CreateApiKey
          title='Create an Element API Key'
          placeholder='Server Key 1'
          {...{ apiKeyType: 'icon', integrationData: IntegrationKeys?.result }}
        />
      </Grid>
      <Grid item xs={12}>
        <CreateApiKey
          title='Create a Fonts API Key'
          placeholder='Server Key 2'
          {...{ apiKeyType: 'font', integrationData: IntegrationKeys?.result }}
        />
      </Grid>
      <Grid item xs={12}>
        <CreateApiKey
          title='Create an Images API Key'
          placeholder='Server Key 3'
          {...{ apiKeyType: 'photo', integrationData: IntegrationKeys?.result }}
        />
      </Grid>
      {/* <Grid item xs={12}>
        <ApiKeyList />
      </Grid> */}
      {/* <Grid item xs={12}>
        <RecentDevicesTable />
      </Grid> */}
    </Grid>
  );
};

export default Security;
