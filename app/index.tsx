import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Cloud, Heart, Leaf, Lock, Shield, PenTool } from 'lucide-react-native';

export default function LandingPage() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background">
            <StatusBar style="dark" />
            <ScrollView className="flex-1" contentContainerClassName="pb-10">

                {/* Navigation */}
                {/* Navigation */}
                <View className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-border/50">
                    <View className="w-full max-w-6xl mx-auto px-6 py-4 flex-row items-center justify-between">
                        <View className="flex-row items-center gap-2">
                            <Leaf size={24} color="#2E7D6F" />
                            <Text className="text-xl font-bold text-primary-dark">MindJournal</Text>
                        </View>

                        {/* Desktop Menu */}
                        <View className="hidden md:flex flex-row items-center gap-10">
                            <TouchableOpacity><Text className="text-text-light font-medium text-[15px] hover:text-primary transition-colors">Features</Text></TouchableOpacity>
                            <TouchableOpacity><Text className="text-text-light font-medium text-[15px] hover:text-primary transition-colors">How It Works</Text></TouchableOpacity>
                            <TouchableOpacity><Text className="text-text-light font-medium text-[15px] hover:text-primary transition-colors">Privacy</Text></TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            onPress={() => router.push('/chat' as any)}
                            className="bg-primary px-8 py-2.5 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105 transition-all active:opacity-90"
                        >
                            <Text className="text-white font-semibold">Mulai Chat</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Hero Section */}
                <View className="w-full max-w-6xl mx-auto px-6 pt-12 pb-24 md:py-24 flex-col md:flex-row items-center gap-12 relative">
                    <View className="flex-1 items-center md:items-start z-10">
                        <View className="bg-accent-soft px-4 py-2 rounded-full mb-6 self-center md:self-start border border-accent/50 flex-row items-center gap-2">
                            <Lock size={14} color="#2E7D6F" />
                            <Text className="text-primary-dark font-medium text-xs">Privacy-First Mental Wellness</Text>
                        </View>

                        <Text className="text-4xl md:text-6xl font-bold text-primary-dark text-center md:text-left mb-2 leading-tight">
                            Your Safe Space for
                        </Text>
                        <Text className="text-4xl md:text-6xl font-bold text-gradient text-center md:text-left mb-6 leading-tight">
                            Daily Reflection
                        </Text>

                        <Text className="text-text-light text-center md:text-left text-lg mb-8 max-w-2xl leading-relaxed">
                            A mindful journaling companion that respects your privacy.
                            Write freely, reflect deeply, and let AI gently guide your thoughts —
                            only when you choose.
                        </Text>

                        <View className="flex-col md:flex-row gap-4 w-full max-w-md items-center md:items-start mb-12 md:mb-0">
                            <TouchableOpacity
                                onPress={() => router.push('/chat' as any)}
                                className="bg-primary px-8 py-4 rounded-xl w-full md:w-auto flex-row justify-center items-center shadow-lg shadow-primary/30 active:opacity-90 hover:scale-105 transition-transform"
                            >
                                <Text className="text-white text-lg font-bold mr-2">Mulai Chat Sekarang</Text>
                                <Text className="text-white text-lg font-bold">→</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Stats - Background optimized for mobile visibility */}
                        <View className="flex-row justify-between md:justify-start items-center gap-4 md:gap-12 w-full opacity-100 scale-90 md:scale-100 origin-top transform mb-16 md:mb-0 md:mt-12">
                            <View className="items-center md:items-start">
                                <Text className="text-4xl md:text-3xl font-bold text-primary-dark">100%</Text>
                                <Text className="text-text-muted text-xs md:text-sm">Local</Text>
                            </View>
                            <View className="w-[1px] h-10 bg-border" />
                            <View className="items-center md:items-start">
                                <Text className="text-4xl md:text-3xl font-bold text-primary-dark">Zero</Text>
                                <Text className="text-text-muted text-xs md:text-sm">Data</Text>
                            </View>
                            <View className="w-[1px] h-10 bg-border" />
                            <View className="items-center md:items-start">
                                <Text className="text-4xl md:text-3xl font-bold text-primary-dark">Free</Text>
                                <Text className="text-text-muted text-xs md:text-sm">Forever</Text>
                            </View>
                        </View>
                    </View>

                    {/* Hero Visual Card */}
                    <View className="flex-1 w-full max-w-md md:max-w-full items-center md:items-end mt-8 md:mt-0 z-20">
                        <View className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl w-full border border-border/50 transform md:rotate-2 hover:rotate-0 transition-all duration-500">
                            <View className="flex-row justify-between items-center mb-6">
                                <Text className="text-text-muted text-sm font-medium">Today's Entry</Text>
                                <View className="flex-row gap-2">
                                    <Text className="text-2xl bg-accent-soft p-1 rounded-full shadow-sm">😊</Text>
                                    <Text className="text-2xl opacity-30 grayscale">😐</Text>
                                    <Text className="text-2xl opacity-30 grayscale">😔</Text>
                                </View>
                            </View>
                            <Text className="text-text-light italic mb-8 leading-relaxed text-lg font-serif">
                                "Today I felt grateful for the small moments. The morning coffee,
                                the sunshine through my window. Even though work was stressful, I managed to breathe through it..."
                            </Text>
                            <View className="flex-row justify-between items-center border-t border-border/30 pt-6">
                                <View className="flex-row items-center gap-2">
                                    <View className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-sm shadow-green-500/50" />
                                    <Text className="text-text-muted text-xs font-medium">Saved locally</Text>
                                </View>
                                <TouchableOpacity onPress={() => router.push('/chat' as any)} className="bg-accent-soft px-4 py-1.5 rounded-full border border-accent/30 shadow-sm flex-row items-center gap-1.5">
                                    <Text className="text-xs">✨</Text>
                                    <Text className="text-primary-dark font-bold text-xs">AI Insight Available</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Floating Elements Background */}
                        <View className="absolute -z-10 top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                        <View className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse" />
                    </View>
                </View>

                {/* Features Section */}
                <View className="py-20 bg-white w-full">
                    <View className="w-full max-w-6xl mx-auto px-6">
                        <View className="items-center mb-16">
                            <Text className="text-primary font-bold uppercase text-xs tracking-widest mb-3 bg-accent-soft px-3 py-1 rounded-full">Features</Text>
                            <Text className="text-3xl md:text-5xl font-bold text-primary-dark text-center">
                                Designed for Your
                            </Text>
                            <Text className="text-3xl md:text-5xl font-bold text-primary-light text-center mb-6">
                                Peace of Mind
                            </Text>
                            <Text className="text-text-light text-center max-w-xl text-lg">
                                Everything you need to reflect, grow, and maintain mental clarity.
                            </Text>
                        </View>

                        <View className="flex-row flex-wrap gap-6 justify-center">
                            <FeatureCard
                                icon="👤"
                                title="Guest Mode First"
                                desc="Start immediately without creating an account. No sign-ups, no barriers — just you and your thoughts."
                                className="w-full md:w-[48%] lg:w-[23%]"
                            />
                            <FeatureCard
                                icon="📝"
                                title="Daily Check-in"
                                desc="Quick mood selection and journaling. Express yourself in seconds or take your time with longer entries."
                                className="w-full md:w-[48%] lg:w-[23%]"
                            />
                            <FeatureCard
                                icon="📱"
                                title="Local-First Storage"
                                desc="Your data stays on your device. We believe your thoughts belong to you — and only you."
                                className="w-full md:w-[48%] lg:w-[23%]"
                            />
                            <FeatureCard
                                icon="✨"
                                title="AI Reflection"
                                desc="Get gentle, thoughtful reflections on your entries. AI acts as a mirror, not a therapist — asking questions to deepen your self-awareness."
                                className="w-full md:w-[48%] lg:w-[23%]"
                                featured
                            />
                        </View>
                    </View>
                </View>

                {/* How It Works Section */}
                <View className="py-20 bg-background w-full border-t border-border/50">
                    <View className="w-full max-w-6xl mx-auto px-6">
                        <View className="items-center mb-16">
                            <Text className="text-primary font-bold uppercase text-xs tracking-widest mb-3 bg-accent-soft px-3 py-1 rounded-full">How It Works</Text>
                            <Text className="text-3xl md:text-5xl font-bold text-primary-dark text-center mb-2">
                                Simple, Mindful,
                            </Text>
                            <Text className="text-3xl md:text-5xl font-bold text-gradient text-center mb-6">
                                Private
                            </Text>
                            <Text className="text-text-light text-center text-lg">
                                A thoughtful approach to digital journaling.
                            </Text>
                        </View>

                        <View className="flex-col md:flex-row justify-between items-start gap-8 relative">
                            {/* Step 1 */}
                            <View className="flex-1 items-center md:items-start z-10 w-full">
                                <View className="w-12 h-12 rounded-full bg-primary text-white items-center justify-center mb-6 shadow-lg shadow-primary/30">
                                    <Text className="text-white font-bold text-xl">1</Text>
                                </View>
                                <View className="bg-white p-6 rounded-3xl border border-border shadow-sm w-full relative overflow-hidden group hover:shadow-md transition-all">
                                    <Text className="text-4xl absolute -right-2 -bottom-2 opacity-10">📝</Text>
                                    <Text className="text-xl font-bold text-primary-dark mb-3">Write Freely</Text>
                                    <Text className="text-text-light leading-relaxed">
                                        Open the app and start journaling. Select your mood or dive straight into writing. Everything stays on your device.
                                    </Text>
                                </View>
                            </View>

                            {/* Connector (Desktop Only) */}
                            <View className="hidden md:flex h-[2px] bg-border flex-1 mt-12 mx-4" />

                            {/* Step 2 */}
                            <View className="flex-1 items-center md:items-start z-10 w-full">
                                <View className="w-12 h-12 rounded-full bg-primary text-white items-center justify-center mb-6 shadow-lg shadow-primary/30">
                                    <Text className="text-white font-bold text-xl">2</Text>
                                </View>
                                <View className="bg-white p-6 rounded-3xl border border-border shadow-sm w-full relative overflow-hidden group hover:shadow-md transition-all">
                                    <Text className="text-4xl absolute -right-2 -bottom-2 opacity-10">🎯</Text>
                                    <Text className="text-xl font-bold text-primary-dark mb-3">Choose When to Reflect</Text>
                                    <Text className="text-text-light leading-relaxed">
                                        Only when you tap "Reflect with AI" does your entry get processed. You're always in control.
                                    </Text>
                                </View>
                            </View>

                            {/* Connector (Desktop Only) */}
                            <View className="hidden md:flex h-[2px] bg-border flex-1 mt-12 mx-4" />

                            {/* Step 3 */}
                            <View className="flex-1 items-center md:items-start z-10 w-full">
                                <View className="w-12 h-12 rounded-full bg-primary text-white items-center justify-center mb-6 shadow-lg shadow-primary/30">
                                    <Text className="text-white font-bold text-xl">3</Text>
                                </View>
                                <View className="bg-white p-6 rounded-3xl border border-border shadow-sm w-full relative overflow-hidden group hover:shadow-md transition-all">
                                    <Text className="text-4xl absolute -right-2 -bottom-2 opacity-10">💡</Text>
                                    <Text className="text-xl font-bold text-primary-dark mb-3">Gain Insights</Text>
                                    <Text className="text-text-light leading-relaxed">
                                        Receive thoughtful questions and reflections. The AI helps you see patterns — never prescribes solutions.
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Privacy Section */}
                <View className="py-20 bg-white w-full border-t border-border/50">
                    <View className="w-full max-w-6xl mx-auto px-6 flex-col md:flex-row items-center gap-16">
                        {/* Text Content */}
                        <View className="flex-1">
                            <Text className="text-primary font-bold uppercase text-xs tracking-widest mb-3 bg-accent-soft px-3 py-1 rounded-full self-start">Privacy & Security</Text>
                            <Text className="text-3xl md:text-5xl font-bold text-primary-dark mb-2">
                                Your Thoughts,
                            </Text>
                            <Text className="text-3xl md:text-5xl font-bold text-gradient mb-6">
                                Your Control
                            </Text>
                            <Text className="text-text-light text-lg mb-8 leading-relaxed">
                                We built MindJournal with privacy as the foundation, not an afterthought. Your mental wellness journey deserves complete confidentiality.
                            </Text>

                            <View className="gap-6">
                                <PrivacyItem title="Zero Data Tracking" desc="No analytics, no data harvesting, no ads." />
                                <PrivacyItem title="Stateless AI Processing" desc="AI doesn't remember past conversations or build profiles." />
                                <PrivacyItem title="Encrypted Sync (Optional)" desc="If you choose to backup, it's end-to-end encrypted." />
                                <PrivacyItem title="No Medical Claims" desc="AI reflects, it doesn't diagnose or prescribe." />
                            </View>
                        </View>

                        {/* Visual Content */}
                        <View className="flex-1 items-center">
                            <View className="relative w-64 h-64 items-center justify-center">
                                <View className="absolute w-full h-full bg-primary/5 rounded-full animate-pulse blur-xl" />
                                <View className="absolute w-48 h-48 border-2 border-primary/20 rounded-full" />
                                <View className="absolute w-32 h-32 border-2 border-primary/40 rounded-full" />
                                <Text className="text-8xl">🛡️</Text>
                            </View>
                            <View className="flex-row flex-wrap justify-center gap-3 mt-8">
                                <View className="bg-accent-soft px-4 py-2 rounded-full border border-accent/50">
                                    <Text className="text-primary-dark font-medium text-sm">Local Storage</Text>
                                </View>
                                <View className="bg-accent-soft px-4 py-2 rounded-full border border-accent/50">
                                    <Text className="text-primary-dark font-medium text-sm">No Tracking</Text>
                                </View>
                                <View className="bg-accent-soft px-4 py-2 rounded-full border border-accent/50">
                                    <Text className="text-primary-dark font-medium text-sm">E2E Encrypted</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* CTA Section */}
                <View className="py-24 bg-primary-dark w-full relative overflow-hidden">
                    <View className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                    <View className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

                    <View className="w-full max-w-4xl mx-auto px-6 text-center z-10">
                        <Text className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Start Your Mindful Journey Today
                        </Text>
                        <Text className="text-primary-light text-xl mb-10 max-w-2xl mx-auto">
                            Join thousands who've found clarity through private, thoughtful reflection.
                        </Text>

                        <Button
                            className="bg-white self-center px-8 py-4 rounded-xl shadow-xl hover:scale-105 active:opacity-90 transition-all"
                            onPress={() => router.push('/chat' as any)}
                        >
                            <View className="flex-row items-center gap-2">
                                <Text className="text-primary-dark font-bold text-lg">Mulai Chat Sekarang</Text>
                                <Text className="text-primary-dark font-bold text-lg">→</Text>
                            </View>
                        </Button>

                        <Text className="text-primary-muted text-sm mt-8 opacity-80">
                            No account required • Always free • Your data stays yours
                        </Text>
                    </View>
                </View>

                {/* Footer */}
                <View className="bg-background pt-16 pb-8 border-t border-border">
                    <View className="w-full max-w-6xl mx-auto px-6">
                        <View className="flex-col md:flex-row justify-between gap-12 mb-16">
                            {/* Brand */}
                            <View className="max-w-xs">
                                <View className="flex-row items-center gap-2 mb-4">
                                    <Leaf size={24} color="#2E7D6F" />
                                    <Text className="text-xl font-bold text-primary-dark">MindJournal</Text>
                                </View>
                                <Text className="text-text-muted leading-relaxed">
                                    A safe space for daily reflection and mental wellness.
                                </Text>
                            </View>

                            {/* Links */}
                            <View className="flex-row flex-wrap gap-12 md:gap-24">
                                <View>
                                    <Text className="font-bold text-primary-dark mb-4">Product</Text>
                                    <View className="gap-3">
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">Features</Text></TouchableOpacity>
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">How It Works</Text></TouchableOpacity>
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">Privacy</Text></TouchableOpacity>
                                    </View>
                                </View>
                                <View>
                                    <Text className="font-bold text-primary-dark mb-4">Legal</Text>
                                    <View className="gap-3">
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">Terms of Service</Text></TouchableOpacity>
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">Privacy Policy</Text></TouchableOpacity>
                                    </View>
                                </View>
                                <View>
                                    <Text className="font-bold text-primary-dark mb-4">Connect</Text>
                                    <View className="gap-3">
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">Twitter</Text></TouchableOpacity>
                                        <TouchableOpacity><Text className="text-text-muted hover:text-primary transition-colors">GitHub</Text></TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View className="border-t border-border pt-8 text-center">
                            <Text className="text-center text-text-muted text-sm">
                                © 2026 MindJournal. Made with 💚 for mental wellness.
                            </Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

function FeatureCard({ icon, title, desc, className, featured }: { icon: string, title: string, desc: string, className?: string, featured?: boolean }) {
    return (
        <View className={`p-6 rounded-3xl border transition-all ${featured
            ? 'bg-accent-soft border-accent shadow-md hover:shadow-lg scale-[1.02]'
            : 'bg-background border-border shadow-sm hover:shadow-md hover:-translate-y-1'
            } ${className}`}>
            {featured && (
                <View className="bg-primary/10 self-start px-3 py-1 rounded-full mb-4">
                    <Text className="text-primary-dark text-xs font-bold uppercase tracking-wider">Premium</Text>
                </View>
            )}
            <Text className="text-4xl mb-4 bg-white self-start p-3 rounded-2xl shadow-sm">{icon}</Text>
            <Text className="text-xl font-bold text-primary-dark mb-3">{title}</Text>
            <Text className="text-text-light leading-relaxed">{desc}</Text>
        </View>
    );
}

function PrivacyItem({ title, desc }: { title: string, desc: string }) {
    return (
        <View className="flex-row gap-4 items-start">
            <View className="bg-accent-soft w-6 h-6 rounded-full items-center justify-center mt-1 shrink-0">
                <Text className="text-primary-dark text-xs font-bold">✓</Text>
            </View>
            <View className="flex-1">
                <Text className="font-bold text-primary-dark text-lg mb-1">{title}</Text>
                <Text className="text-text-light">{desc}</Text>
            </View>
        </View>
    );
}

function Button({ children, className, onPress }: { children: React.ReactNode, className?: string, onPress?: () => void }) {
    return (
        <TouchableOpacity className={className} onPress={onPress}>
            {children}
        </TouchableOpacity>
    );
}

