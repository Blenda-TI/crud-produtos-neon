import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';
import { listarProdutos, criarProduto, apagarProduto } from './api';
import { styles } from './styles';

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [carregando, setCarregando] = useState(true);

  async function carregar() {
    try {
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar() {
    if (!nome.trim() || !preco.trim()) {
      Alert.alert('Atenção', 'Preencha o nome e o preço do produto.');
      return;
    }

    const precoNumerico = parseFloat(preco.replace(',', '.'));
    if (isNaN(precoNumerico)) {
      Alert.alert('Atenção', 'Digite um preço válido.');
      return;
    }

    try {
      await criarProduto(nome.trim(), precoNumerico);
      setNome('');
      setPreco('');
      carregar();
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    }
  }

  function confirmarExclusao(id) {
    Alert.alert('Excluir produto', 'Tem certeza que deseja apagar este item?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await apagarProduto(id);
            carregar();
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir o produto.');
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      <View style={styles.header}>
        <Text style={styles.titulo}>Catálogo de Produtos</Text>
        <Text style={styles.subtitulo}>Gerencie seu estoque na nuvem</Text>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.cardForm}>
          <View>
            <Text style={styles.label}>Nome do produto</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Teclado Mecânico"
              placeholderTextColor="#94a3b8"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View>
            <Text style={styles.label}>Preço (R$)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 199.90"
              placeholderTextColor="#94a3b8"
              value={preco}
              onChangeText={setPreco}
              keyboardType="numeric"
            />
          </View>

          <Pressable style={styles.btnSalvar} onPress={salvar}>
            <Text style={styles.btnSalvarTxt}>Salvar</Text>
          </Pressable>
        </View>

        <Text style={styles.secaoTitulo}>
          Produtos Cadastrados ({produtos.length})
        </Text>

        {carregando ? (
          <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={produtos}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={styles.infoProduto}>
                  <Text style={styles.nomeProduto}>{item.nome}</Text>
                  <View style={styles.badgePreco}>
                    <Text style={styles.precoProduto}>
                      R$ {Number(item.preco).toFixed(2).replace('.', ',')}
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={styles.btnExcluir}
                  onPress={() => confirmarExclusao(item.id)}
                >
                  <Text style={styles.btnExcluirTxt}>Excluir</Text>
                </Pressable>
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.vazioContainer}>
                <Text style={styles.vazioTitulo}>Nenhum produto cadastrado</Text>
                <Text style={styles.vazioSub}>
                  Adicione o primeiro item usando o formulário acima.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </View>
  );
}