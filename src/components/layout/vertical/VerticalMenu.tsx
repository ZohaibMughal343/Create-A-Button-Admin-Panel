import { useParams, useRouter } from 'next/navigation';
import { useTheme } from '@mui/material/styles';
import PerfectScrollbar from 'react-perfect-scrollbar';
import type { getDictionary } from '@/utils/getDictionary';
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu';
import { Menu, MenuItem, MenuSection, SubMenu } from '@menu/vertical-menu';
import { toast } from 'react-toastify';
import useVerticalNav from '@menu/hooks/useVerticalNav';
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon';
import menuItemStyles from '@core/styles/vertical/menuItemStyles';
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles';
import { Button } from '@mui/material';

type RenderExpandIconProps = {
  open?: boolean;
  transitionDuration?: VerticalMenuContextProps['transitionDuration'];
};

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>;
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void;
  readonly isCollapsed: boolean;
  readonly isHovered: boolean;
};

const RenderExpandIcon = ({ open, transitionDuration }: RenderExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
);

const VerticalMenu = ({ dictionary, scrollMenu, isCollapsed, isHovered }: Props) => {
  // Hooks
  const theme = useTheme();
  const router = useRouter();
  const verticalNavOptions = useVerticalNav();
  const params = useParams();

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions;
  const { lang: locale } = params;

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar;
  const isExpanded = !isCollapsed || isHovered;

  const onLoggingOut = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    router.push('/login');
    toast.success('Logout successful');
  };

  return (
    <>
      <ScrollWrapper
        {...(isBreakpointReached
          ? {
            className: 'bs-full overflow-y-auto overflow-x-hidden flex flex-col',
            onScroll: container => scrollMenu(container, false)
          }
          : {
            options: { wheelPropagation: false, suppressScrollX: true },
            onScrollY: container => scrollMenu(container, true)
          })}
      >
        {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
        {/* Vertical Menu */}
        <Menu
          popoutMenuOffset={{ mainAxis: 23 }}
          menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
          renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
          renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
          menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
        >
          <MenuSection label={''}>
            <MenuItem href={`/${locale}/dashboard`} icon={<i className='tabler-category-2' />}>
              Dashboard
            </MenuItem>

            <SubMenu label='Products' icon={<i className='tabler-shopping-bag-minus' />}>
              {/* <MenuItem href={`/${locale}/dashboard/products/add`}>Product Add</MenuItem> */}
              <MenuItem href={`/${locale}/dashboard/products/list`}>Product List</MenuItem>
              <MenuItem href={`/${locale}/dashboard/products/category`}>Product Category</MenuItem>
            </SubMenu>

            {/* <MenuItem href={`/${locale}/dashboard/category`} icon={<i className='tabler-shopping-cart' />}>
            Category
          </MenuItem> */}

            <SubMenu label='Template' icon={<i className='tabler-template' />}>
              <MenuItem href={`/${locale}/dashboard/template/template-list`}>Template List</MenuItem>
              <MenuItem href={`/${locale}/dashboard/template/template-category`}>Template Category</MenuItem>
            </SubMenu>

            <SubMenu label='Elements' icon={<i className='tabler-sort-descending-shapes' />}>
              <MenuItem href={`/${locale}/dashboard/element/element-list`}>Element List</MenuItem>
              <MenuItem href={`/${locale}/dashboard/element/element-category`}>Element Category</MenuItem>
            </SubMenu>

            <MenuItem href={`/${locale}/dashboard/orders`} icon={<i className='tabler-clipboard-data' />}>
              Orders
            </MenuItem>

            <MenuItem href={`/${locale}/dashboard/images`} icon={<i className='tabler-photo' />}>
              Images
            </MenuItem>

            <MenuItem href={`/${locale}/dashboard/fonts`} icon={<i className='tabler-text-size' />}>
              Fonts
            </MenuItem>

            <MenuItem href={`/${locale}/dashboard/feedback`} icon={<i className='tabler-message-circle' />}>
              Feedback
            </MenuItem>

            {/* <MenuItem href={`/${locale}/dashboard/account-settings`} icon={<i className='tabler-user-circle' />}>
            Profile
          </MenuItem> */}
          </MenuSection>
        </Menu>

        {/* <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <GenerateVerticalMenu menuData={menuData(dictionary)} />
      </Menu> */}
      </ScrollWrapper>
      <div className='flex items-center justify-center plb-2 pli-3'>
        <Button
          fullWidth={isExpanded}
          variant={isExpanded && 'contained'}
          size={isExpanded ? 'medium' : 'large'}
          color='error'
          startIcon={<i className='tabler-logout-2' />}
          onClick={onLoggingOut}
          {...{
            sx: { '& .MuiButton-startIcon': { marginInlineStart: 1.5 } }
          }}
        >
          {isExpanded && 'Logout'}
        </Button>
      </div>
    </>
  );
};

export default VerticalMenu;
