// Initialize Supabase client via shared helper
const supabaseClient = typeof getSupabaseClient === 'function' ? getSupabaseClient() : null;

if (!supabaseClient) {
  console.error('Supabase client is not initialized.');
}

// Login with email or username and password
async function loginWithEmailOrUsername() {
  const emailOrUsername = document.getElementById('loginInput').value;
  const password = document.getElementById('loginPassword').value;

  if (!emailOrUsername || !password) {
    alert('Please enter both email/username and password.');
    return;
  }

  if (!supabaseClient || !supabaseClient.auth) {
    console.error('Supabase client is not initialized.');
    alert('Error: Supabase is not available. Please try again later.');
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: emailOrUsername.includes('@') ? emailOrUsername : null,
    password: password,
  });

  if (error) {
    console.error('Login Error:', error.message);
    alert('Login failed. Please check your credentials.');
  } else if (data.user) {
    


    window.location.href = '/index.html'; // Redirect to another page
  }
}

// Login with an OAuth provider
async function loginWithProvider(provider) {
  if (!supabaseClient || !supabaseClient.auth) {
    console.error('Supabase client is not initialized.');
    alert('Error: Supabase is not available. Please try again later.');
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: window.location.origin + '/auth/callback', // Ensure this matches your redirect URL
    },
  });

  if (error) {
    console.error(`${provider} Login Error:`, error.message);
  } else {
    console.log(`${provider} Login initiated. Redirecting...`);
  }
}

// Function to handle redirect after login (for OAuth)
const handleRedirectAfterLogin = async () => {
  if (!supabaseClient || !supabaseClient.auth) {
    console.error('Supabase client is not initialized.');
    return;
  }

  const { data, error } = await supabaseClient.auth.getSessionFromUrl({ storeSession: true });

  if (error) {
    console.error('Error handling redirect:', error.message);
    alert('There was an issue logging you in. Please try again.');
    return;
  }

  if (data.session) {
    console.log('OAuth Login Successful:', data.session.user);

    // Fetch user profile after login
    const { data: profileData, error: profileError } = await supabaseClient
      .from('user_profiles')
      .select('*')
      .eq('user_id', data.session.user.id)
      .single();

    if (profileError) {
      console.error('Error fetching user profile:', profileError.message);
    } else {
      console.log('User profile fetched:', profileData);
    }

    window.location.href = '/index.html'; // Redirect to the desired page after login
  } else {
    console.warn('No session found after redirect. Ensure the provider setup is correct.');
  }
};

// Register with email, username, and password
// Register with email, username, and password
async function registerWithEmail() {
  const username = document.getElementById('registerUsername').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  if (!email || !password || !username) {
    alert('Please fill in all required fields.');
    return;
  }

  if (!supabaseClient || !supabaseClient.auth) {
    console.error('Supabase client is not initialized.');
    alert('Error: Supabase is not available. Please try again later.');
    return;
  }


  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error('Registration Error:', error.message);
    alert('Registration failed. Please try again.');
  } else if (data.user) {
    console.log('User registered:', data.user);

    // Insert into user_profiles table, using the logged-in user's ID
    const { error: profileError } = await supabaseClient
      .from('user_profiles')
      .insert({
        user_id: data.user.id, // Make sure user_id is the logged-in user's ID
        nickname: username, // Storing the username as nickname in user_profiles
        favourite_media_type: 'movie' // Default value, can be updated later
      });

    if (profileError) {
      console.error('Error creating user profile:', profileError.message);
      alert('Profile creation failed. Please contact support.');
    } else {
      console.log('User profile created successfully');
      alert('Registration successful! Check your email for confirmation.');
      window.location.href = '/login.html'; // Redirect after registration
    }
  }
}


// Listen for auth state changes
if (supabaseClient && supabaseClient.auth) {
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (session) {
    } else {
    }
  });
}

// Event listeners for login and register buttons
document.addEventListener('DOMContentLoaded', () => {
  if (!supabaseClient || !supabaseClient.auth) {
    return;
  }
  document.getElementById('loginButton').addEventListener('click', loginWithEmailOrUsername);

  // document.getElementById('githubLoginBtn').addEventListener('click', () => loginWithProvider('github'));
  // document.getElementById('discordLoginBtn').addEventListener('click', () => loginWithProvider('discord'));
  // document.getElementById('twitchLoginBtn').addEventListener('click', () => loginWithProvider('twitch'));

  document.getElementById('registerButton').addEventListener('click', registerWithEmail);
});
