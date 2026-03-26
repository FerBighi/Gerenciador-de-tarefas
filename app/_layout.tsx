import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  FlatList,
  Keyboard
} from 'react-native';

export default function NovaTarefa() {
  // 1. Estados para os campos do formulário (Entrada de Dados)
  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState(false);
  const [valorConta, setValorConta] = useState('');

  // 2. Estado para acumular a lista de tarefas (Estado Local)
  const [listaTarefas, setListaTarefas] = useState([]);


  // Função para adicionar a tarefa na lista
  const adicionarTarefa = () => {
    if (titulo.trim() === '') return; // Impede adicionar tarefas vazias

    const novaTarefa = {
      id: Math.random().toString(), // Gera um ID único simples
      nome: titulo,
      urgente: prioridade
    };

    // Sincronização: Adiciona a nova tarefa à lista existente
    // Usamos o operador spread (...) para manter as tarefas anteriores e adicionar a nova
    setListaTarefas([novaTarefa, ...listaTarefas]);

    // Limpa os campos após adicionar (Autonomia e Feedback)
    setTitulo('');
    setPrioridade(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gerenciador de Tarefas</Text>

      {/* Seção de Entrada */}
      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="O que precisa ser feito?"
          onChangeText={setTitulo}
          value={titulo} //Um componente controlado é aquele cujo valor é gerenciado pelo estado do componente (useState), e não pelo DOM nativo.
        //value="Texto Fixo" - O input sempre exibirá "Texto Fixo". O usuário não conseguirá editar o texto, pois o value está travado.
        />

        <View style={styles.row}>
          <Text>Tarefa Urgente?</Text>
          <Switch
            value={prioridade}
            onValueChange={(valor) => setPrioridade(valor)}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
        <Text style={styles.textoBotao}>ADICIONAR TAREFA</Text>
      </TouchableOpacity>

      {/* 3. Área de Lista (Reatividade em tempo real) */}
      <Text style={styles.subHeader}>Minhas Tarefas ({listaTarefas.length})</Text>

      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, item.urgente ? styles.cardUrgente : styles.cardNormal]}>
            <Text style={styles.cardText}>{item.nome}</Text>
            <Text style={styles.statusTag}>
              {item.urgente ? "🔴 URGENTE" : "🟢 Normal"}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa cadastrada.</Text>}
      />

      {/* autoCapitalize="none" -> NÃO coloca letra maiúscula automaticamente */}
      <View style={{ marginTop: 20 }}>
                <Text style={{ fontWeight: 'bold' }}>Digite seu email</Text>
        <TextInput
          style={styles.key}
          placeholder="Digite seu e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={{ fontWeight: 'bold' }}>Calculadora de 10% do valor</Text>
        <TextInput
          style={styles.key}
          placeholder="Digite o valor"
          keyboardType="numeric"
          value={valorConta}
          onChangeText={setValorConta}
        />
        <Text style={styles.resultado}>
          10%: R$ {(parseFloat(valorConta || 0) * 0.1).toFixed(2)}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#666'
  },
  formulario: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    marginBottom: 10
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    padding: 8,
    fontSize: 16
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  botao: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center'
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },
  key: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  resultado: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3'
  },

  // Estilos da Lista
  card: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  cardNormal: { borderLeftWidth: 5, borderLeftColor: '#4CAF50' },
  cardUrgente: { borderLeftWidth: 5, borderLeftColor: '#F44336' },
  cardText: { fontSize: 16, color: '#333', flex: 1 },
  statusTag: { fontSize: 12, fontWeight: 'bold' },
  vazio: { textAlign: 'center', marginTop: 20, color: '#999', fontStyle: 'italic' }
});