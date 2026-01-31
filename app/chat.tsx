import { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Modal, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf, ArrowLeft, Send, Lock, Check, AlertTriangle } from 'lucide-react-native';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// NOTE: For Android Emulator use 10.0.2.2, for real device use LAN IP.
// react-native-dotenv or expo-constants is recommended for production.
const API_URL = 'http://localhost:3000';

export default function ChatPage() {
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showConsent, setShowConsent] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const flatListRef = useRef<FlatList>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages]);

    const handleConsent = () => {
        setShowConsent(false);
        // Add welcome message
        setMessages([
            {
                role: 'assistant',
                content: 'Halo! 👋 Selamat datang di MindJournal. Saya di sini untuk mendengarkan dan menemanimu berefleksi. Bagaimana perasaanmu hari ini?',
                timestamp: new Date(),
            },
        ]);
    };

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            role: 'user',
            content: input.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);

        try {
            // Prepare conversation history for API
            const conversationHistory = messages.map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

            const response = await fetch(`${API_URL}/api/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage.content,
                    conversation_history: conversationHistory,
                }),
            });

            const data = await response.json();

            if (data.error) {
                setError(data.error);
                return;
            }

            const assistantMessage: Message = {
                role: 'assistant',
                content: data.response,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (err) {
            console.error('Failed to send message:', err);
            setError('Gagal menghubungi server. Silakan coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const renderMessage = ({ item }: { item: Message }) => (
        <View className={`flex-row mb-4 ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {item.role === 'assistant' && (
                <View className="bg-primary/10 w-8 h-8 rounded-full items-center justify-center mr-2 self-end mb-1">
                    <Leaf size={16} color="#2E7D6F" />
                </View>
            )}
            <View
                className={`max-w-[80%] p-3 rounded-2xl ${item.role === 'user'
                    ? 'bg-primary rounded-tr-sm'
                    : 'bg-white border border-border rounded-tl-sm'
                    }`}
            >
                <Text
                    className={`text-base leading-5 ${item.role === 'user' ? 'text-white' : 'text-text'
                        }`}
                >
                    {item.content}
                </Text>
                <Text
                    className={`text-[10px] mt-1 text-right ${item.role === 'user' ? 'text-white/70' : 'text-text-muted'
                        }`}
                >
                    {formatTime(item.timestamp)}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top', 'left', 'right']}>
            {/* Main Container - Centered on large screens */}
            <View className="flex-1 w-full max-w-4xl mx-auto bg-background md:bg-white md:shadow-xl md:my-4 md:rounded-2xl overflow-hidden md:border md:border-border">

                {/* Header */}
                <View className="flex-row items-center px-4 py-3 bg-white border-b border-border shadow-sm z-10">
                    <TouchableOpacity onPress={() => router.back()} className="mr-4 p-1">
                        <ArrowLeft size={24} color="#1A3C34" />
                    </TouchableOpacity>
                    <View className="bg-primary/10 p-2 rounded-full mr-3">
                        <Leaf size={20} color="#2E7D6F" />
                    </View>
                    <View>
                        <Text className="font-bold text-lg text-primary-dark">MindJournal</Text>
                        <Text className="text-xs text-primary">{isLoading ? 'Sedang mengetik...' : 'Online'}</Text>
                    </View>
                </View>

                {/* Messages Area */}
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    className="flex-1"
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                >
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        renderItem={renderMessage}
                        keyExtractor={(_, index) => index.toString()}
                        contentContainerClassName="p-4 pb-4"
                        className="flex-1"
                        ListFooterComponent={
                            isLoading ? (
                                <View className="flex-row justify-start mb-4">
                                    <View className="bg-primary/10 w-8 h-8 rounded-full items-center justify-center mr-2 self-end mb-1">
                                        <Leaf size={16} color="#2E7D6F" />
                                    </View>
                                    <View className="bg-white border border-border p-3 rounded-2xl rounded-tl-sm">
                                        <ActivityIndicator size="small" color="#2E7D6F" />
                                    </View>
                                </View>
                            ) : null
                        }
                    />

                    {/* Error Message */}
                    {error && (
                        <View className="mx-4 mb-2 p-3 bg-red-50 border border-red-200 rounded-lg flex-row items-center justify-between">
                            <View className="flex-row items-center flex-1 mr-2">
                                <AlertTriangle size={20} color="#DC2626" className="mr-2" />
                                <Text className="text-red-700 flex-1">{error}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setError(null)}>
                                <Text className="text-red-700 font-bold px-2">✕</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* Input Area */}
                    <View className="p-4 bg-white border-t border-border">
                        <View className="flex-row items-end gap-2">
                            <View className="flex-1 bg-background border border-border rounded-2xl px-4 py-2 min-h-[48px] justify-center">
                                <TextInput
                                    className="text-base text-text max-h-[120px]"
                                    placeholder="Tulis perasaanmu di sini..."
                                    value={input}
                                    onChangeText={setInput}
                                    multiline
                                    editable={!isLoading}
                                    placeholderTextColor="#7A9B92"
                                    style={{ paddingVertical: Platform.OS === 'ios' ? 8 : 4 }}
                                />
                            </View>
                            <TouchableOpacity
                                onPress={sendMessage}
                                disabled={!input.trim() || isLoading}
                                className={`w-12 h-12 rounded-full items-center justify-center ${!input.trim() || isLoading ? 'bg-border' : 'bg-primary'}`}
                            >
                                <Send size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                        <Text className="text-center text-xs text-text-muted mt-2">
                            AI bukan pengganti profesional medis.
                        </Text>
                    </View>
                </KeyboardAvoidingView>
            </View>

            {/* Consent Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={showConsent}
                onRequestClose={() => router.back()} // Handle Android back button
            >
                <View className="flex-1 bg-black/50 justify-center items-center p-4">
                    <View className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <View className="items-center mb-4">
                            <View className="bg-primary/10 p-3 rounded-full mb-2">
                                <Lock size={32} color="#2E7D6F" />
                            </View>
                            <Text className="text-xl font-bold text-primary-dark text-center">Sebelum Kita Mulai</Text>
                        </View>

                        <Text className="text-text-light text-center mb-6">
                            Saya adalah asisten AI yang akan menemanimu berefleksi. Beberapa hal penting:
                        </Text>

                        <View className="gap-4 mb-8">
                            <ConsentItem text="Pesan yang kamu kirim akan diproses oleh AI untuk memberikan respons" />
                            <ConsentItem text="Saya bukan terapis atau profesional kesehatan mental" />
                            <ConsentItem text="Data percakapan tidak disimpan secara permanen" />
                            <ConsentItem text="Jika kamu dalam krisis, silakan hubungi layanan darurat" />
                        </View>

                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={() => router.back()}
                                className="flex-1 py-3 rounded-xl border border-primary items-center"
                            >
                                <Text className="text-primary font-semibold">Kembali</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleConsent}
                                className="flex-1 py-3 rounded-xl bg-primary items-center shadow-md active:opacity-90"
                            >
                                <Text className="text-white font-semibold">Saya Mengerti</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

function ConsentItem({ text }: { text: string }) {
    return (
        <View className="flex-row items-start gap-3">
            <View className="bg-accent-soft w-5 h-5 rounded-full items-center justify-center mt-0.5">
                <Check size={12} color="#2E7D6F" />
            </View>
            <Text className="text-text text-sm flex-1">{text}</Text>
        </View>
    );
}
