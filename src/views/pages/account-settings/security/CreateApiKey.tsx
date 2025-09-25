'use client';

// MUI Imports
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
// import MenuItem from '@mui/material/MenuItem';

// Component Imports
import React, { useEffect, useState } from 'react';
import Loader from '@/components/Loader';
import CustomTextField from '@core/components/mui/TextField';
import { useAddIntegrationMutation, useEditIntegrationMutation } from '@/redux-store/services/integration';
import { IAddIntegration, IIntegrationItem } from '@/types/apps/integrationTypes';
import { useQueryErrorHandler } from '@/hooks/useQueryErrorHandler';

const CreateApiKey = ({
  title,
  apiKeyType,
  placeholder,
  integrationData
}: {
  title: string;
  placeholder: string;
  apiKeyType: 'icon' | 'font' | 'photo' | 'other';
  integrationData: IIntegrationItem[] | undefined;
}) => {
  const [createApiKey, { isLoading: createApiLoading, error: createApiError }] = useAddIntegrationMutation();
  const [changeApiKey, { isLoading: updateApiLoading, error: updateApiError }] = useEditIntegrationMutation();
  const { handleQueryError } = useQueryErrorHandler();

  const actualApiKey = integrationData?.find(item => item.apiKeyType === apiKeyType);

  const [formState, setFormState] = useState<Partial<IAddIntegration>>({
    apiKeyType
  });

  useEffect(() => {
    if (!!createApiError) {
      handleQueryError(createApiError);
    }
  }, [createApiError]);

  useEffect(() => {
    if (!!updateApiError) {
      handleQueryError(updateApiError);
    }
  }, [updateApiError]);

  useEffect(() => {
    setFormState({ ...formState, apiKeyName: actualApiKey?.apiKeyName, apiKeyUrl: actualApiKey?.apiKeyUrl });
  }, [actualApiKey]);

  return (
    <Card>
      <CardHeader {...{ title }} />
      <CardContent className='!pb-0'>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <form className='flex justify-end items-end bs-full flex-col gap-5 pbe-6'>
              {/* <CustomTextField select fullWidth label='Choose the API key type you want to create' defaultValue=''>
                <MenuItem value='full-control'>Full Control</MenuItem>
                <MenuItem value='modify'>Modify</MenuItem>
                <MenuItem value='read-execute'>Read & Execute</MenuItem>
                <MenuItem value='list-folder-contents'>List Folder Contents</MenuItem>
                <MenuItem value='read-only'>Read Only</MenuItem>
                <MenuItem value='read-write'>Read & Write</MenuItem>
              </CustomTextField> */}

              <CustomTextField
                label='Enter the API key'
                placeholder='https://www.example.com/api/v1'
                fullWidth
                {...{
                  name: 'apiKeyUrl',
                  value: formState.apiKeyUrl,
                  onChange: e => setFormState({ ...formState, [e.target.name]: e.target.value })
                }}
              />
              <CustomTextField
                label='Name the API key'
                fullWidth
                {...{
                  name: 'apiKeyName',
                  placeholder: placeholder,
                  value: formState.apiKeyName,
                  onChange: e => setFormState({ ...formState, [e.target.name]: e.target.value })
                }}
              />
              <Button
                variant='contained'
                fullWidth
                {...{
                  onClick: () =>
                    actualApiKey
                      ? changeApiKey({ id: actualApiKey.id, data: formState })
                      : createApiKey(formState as IAddIntegration),
                  disabled: createApiLoading || updateApiLoading
                }}
              >
                <Loader {...{ loading: createApiLoading || updateApiLoading }}>
                  {actualApiKey ? 'Update Key' : 'Create Key'}
                </Loader>
              </Button>
            </form>
          </Grid>
          <Grid item xs={12} md={6} className='flex items-end justify-center '>
            <img src='/images/illustrations/characters/4.png' width={197} height={224} alt='api illustration' />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default CreateApiKey;
