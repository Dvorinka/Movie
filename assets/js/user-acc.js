// Initialize Supabase client via shared helper
const supabaseAuthClient = typeof getSupabaseClient === 'function' ? getSupabaseClient() : null;

// Display user account or login button based on auth state
const displayAuthSection = async () => {
  console.log('Checking user session...');

  if (!supabaseAuthClient) {
    console.error('Supabase client is not initialized.');
    return;
  }

  try {
    const { data: { session }, error } = await supabaseAuthClient.auth.getSession();

    if (error) {
      console.error('Error fetching session:', error.message);
      return;
    }

    console.log('Session data:', session);

    const loginButtons = document.querySelectorAll('#loginButton');
    const userAccounts = document.querySelectorAll('#userAccount');

    if (session?.user) {
      console.log('User is logged in. User data:', session.user);
      loginButtons.forEach((btn) => {
        if (btn) btn.style.display = 'none';
      });
      userAccounts.forEach((acc) => {
        if (acc) acc.style.display = 'block';
      });
    } else {
      console.warn('No active user session found.');
      loginButtons.forEach((btn) => {
        if (btn) btn.style.display = 'block';
      });
      userAccounts.forEach((acc) => {
        if (acc) acc.style.display = 'none';
      });
    }
  } catch (err) {
    console.error('Error in displayAuthSection:', err);
  }
};

// Logout functionality
const setupLogout = () => {
  console.log('Setting up logout functionality...');
  const logoutButtons = document.querySelectorAll('#logoutButton');

  if (!logoutButtons || logoutButtons.length === 0) {
    console.error('Logout button not found.');
    return;
  }

  logoutButtons.forEach((logoutButton) => {
    logoutButton.addEventListener('click', async (event) => {
      event.preventDefault();
      console.log('Logout button clicked.');
      try {
        if (!supabaseAuthClient) {
          console.error('Supabase client is not initialized.');
          return;
        }

        const { error } = await supabaseAuthClient.auth.signOut();

        if (error) {
          console.error('Logout error:', error.message);
          alert('Logout failed. Please try again.');
        } else {
          console.log('User logged out successfully.');
          alert('Logged out successfully!');
          window.location.reload();
        }
      } catch (err) {
        console.error('Error during logout:', err);
      }
    });
  });
};

// Dropdown toggle (works on desktop and touch devices)
const setupUserDropdownToggle = () => {
  console.log('Setting up user dropdown toggles...');
  const dropdownButtons = document.querySelectorAll('#userDropdown');

  if (!dropdownButtons || dropdownButtons.length === 0) {
    return;
  }

  dropdownButtons.forEach((button) => {
    const dropdown = button.closest('.dropdown');
    if (!dropdown) return;

    const menu = dropdown.querySelector('.dropdown-menu');
    if (!menu) return;

    // Toggle on button click (better for touch devices)
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();

      const isVisible = menu.style.display === 'block';
      // Close all other menus
      document.querySelectorAll('.dropdown-menu').forEach((m) => {
        m.style.display = 'none';
      });
      // Toggle current menu
      menu.style.display = isVisible ? 'none' : 'block';
    });

    // Prevent closing when clicking inside the menu
    menu.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach((menu) => {
      menu.style.display = 'none';
    });
  });
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  console.log('Document loaded. Initializing authentication logic...');
  displayAuthSection();
  setupLogout();
  setupUserDropdownToggle();
});
  