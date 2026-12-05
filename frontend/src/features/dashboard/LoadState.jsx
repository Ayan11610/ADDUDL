// What a dashboard shows before its figures arrive: nothing while loading, an alert if they failed.
import Alert from '../../components/ui/Alert.jsx';

export default function LoadState({ failed }) {
  return failed ? <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert> : null;
}
