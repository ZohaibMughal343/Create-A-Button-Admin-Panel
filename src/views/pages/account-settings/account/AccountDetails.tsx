'use client';

// React Imports
import { useState } from 'react';
import type { ChangeEvent } from 'react';

// MUI Imports
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import Chip from '@mui/material/Chip';
import type { SelectChangeEvent } from '@mui/material/Select';

// Component Imports
import CustomTextField from '@core/components/mui/TextField';
import dayjs from 'dayjs';
import { useUpdateAuthMutation } from '@/redux-store/services/auth';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

type UserType = {
  _id: string;
  name: string;
  phone: string;
  email: string;
  image: string;
  role: string;
  joiningDate: string;
  status: string;
  country: string;
  address: string;
};

const AccountDetails = () => {
  // States
  const userData = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const { _id, name, phone, email, image, role, joiningDate, status, country, address } = userData;

  const [updateFormData, setUpdateFormData] = useState<UserType>({
    _id,
    name,
    phone,
    email,
    image,
    role,
    joiningDate,
    status,
    country,
    address
  });
  const [fileInput, setFileInput] = useState<string>('');
  const [imgSrc, setImgSrc] = useState<string>(userData.image);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [updateAuth] = useUpdateAuthMutation();

  const router = useRouter();

  const handleFormChange = async (field: keyof UserType, value: UserType[keyof UserType]) => {
    setUpdateFormData({ ...updateFormData, [field]: value });
  };

  const handleSaveChanges = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      formData.append('email', updateFormData?.email);
      formData.append('image', selectedFile ?? imgSrc);
      formData.append('name', updateFormData?.name);
      formData.append('phone', updateFormData?.phone);
      formData.append('country', updateFormData?.country);
      formData.append('address', updateFormData?.address);

      if (updateFormData?._id && updateFormData) {
        const apiResponse = await updateAuth({
          id: updateFormData._id,
          formData: formData
        }).unwrap();

        if (apiResponse) {
          if (apiResponse?.role === 'Admin') {
            toast.success('Profile update successfully');
            router.push('/dashboard');
            localStorage.setItem('userInfo', JSON.stringify(apiResponse));
          }
        }
      }
    } catch (error: any) {
      console.log(error);
      const errorData = error?.data as { message?: string };
      if (typeof errorData.message === 'string') {
        return toast.error(errorData.message);
      }
    }
  };

  const handleFileInputChange = (file: ChangeEvent) => {
    const reader = new FileReader();
    const { files } = file.target as HTMLInputElement;

    if (files && files.length !== 0) {
      reader.onload = () => setImgSrc(reader.result as string);
      reader.readAsDataURL(files[0]);
      setSelectedFile(files[0]);

      if (reader.result !== null) {
        setFileInput(reader.result as string);
        setUpdateFormData({ ...updateFormData, image: reader.result as string });
      }
    }
  };

  const handleFileInputReset = () => {
    setFileInput('');
    setImgSrc(updateFormData.image);
  };

  return (
    <Card>
      <CardContent className='mbe-4'>
        <div className='flex max-sm:flex-col items-center gap-6'>
          <img height={100} width={100} className='rounded' src={imgSrc} alt='Profile' />
          <div className='flex flex-grow flex-col gap-4'>
            <div className='flex flex-col sm:flex-row gap-4'>
              <Button component='label' variant='contained' htmlFor='account-settings-upload-image'>
                Upload New Photo
                <input
                  hidden
                  type='file'
                  value={fileInput}
                  accept='.jpg,.jpeg,.png'
                  onChange={handleFileInputChange}
                  id='account-settings-upload-image'
                />
              </Button>
              <Button variant='tonal' color='secondary' onClick={handleFileInputReset}>
                Reset
              </Button>
            </div>
            <Typography>Allowed JPG, GIF or PNG. Max size of 800K</Typography>
          </div>
        </div>
      </CardContent>
      <CardContent>
        <form onSubmit={handleSaveChanges}>
          <Grid container spacing={6}>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Full Name'
                value={updateFormData.name}
                placeholder='John'
                onChange={e => handleFormChange('name', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Email'
                value={updateFormData.email}
                placeholder='john.doe@gmail.com'
                onChange={e => handleFormChange('email', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Phone Number'
                value={updateFormData.phone}
                placeholder='+1 (234) 567-8901'
                onChange={e => handleFormChange('phone', e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Country'
                value={updateFormData.country}
                placeholder='USA'
                onChange={e => handleFormChange('country', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Address'
                value={updateFormData.address}
                placeholder='Address'
                onChange={e => handleFormChange('address', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField fullWidth label='Role' value={updateFormData.role} placeholder='Role' disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField fullWidth label='Status' value={updateFormData.status} placeholder='Status' disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='Joining Date'
                value={dayjs(updateFormData.joiningDate).format('DD/MM/YYYY')}
                placeholder='Joining Date'
                disabled
              />
            </Grid>
            <Grid item xs={12} className='flex gap-4 flex-wrap'>
              <Button variant='contained' type='submit'>
                Save Changes
              </Button>
              <Button
                variant='tonal'
                type='reset'
                color='secondary'
                onClick={() =>
                  setUpdateFormData({
                    _id,
                    name,
                    phone,
                    email,
                    image,
                    role,
                    joiningDate,
                    status,
                    country,
                    address
                  })
                }
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default AccountDetails;
