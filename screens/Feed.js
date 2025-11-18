import React from 'react';
import {
  SafeAreaView,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import PropTypes from 'prop-types';
import CardList from '../components/CardList';
import { fetchImages } from '../utils/api';

export default class Feed extends React.Component {
  static propTypes = {
    style: PropTypes.object,
  };
  static defaultProps = {
    style: null,
  };

  state = {
    loading: true,
    error: false,
    items: [],
  };

  async componentDidMount() {
    try {
      const items = await fetchImages();
      this.setState({ loading: false, items });
    } catch (e) {
      this.setState({ loading: false, error: true });
    }
  }

  render() {
    const { style } = this.props;
    const { loading, error, items } = this.state;

    if (loading)
      return <ActivityIndicator size="large" style={styles.center} />;
    if (error) return <Text style={styles.center}>Error loading feed.</Text>;

    return (
      <SafeAreaView style={style}>
        <CardList items={items} />
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
