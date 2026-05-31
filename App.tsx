import React from 'react';

import {AuthProvider} from './src/context';
import {RootNavigator} from './src/navigation';

function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

export default App;