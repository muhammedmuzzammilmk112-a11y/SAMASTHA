import React from 'react';
import { motion } from 'framer-motion';
import { History, BookOpen, Users, Globe } from 'lucide-react';
import './HistoryMalayalam.css';

const HistoryMalayalam = () => {
    return (
        <div className="malayalam-history-wrap">
            <div className="section-header">
                <span className="gold-text-small">ചരിത്ര വിശകലനം</span>
                <h2 className="serif">സമസ്ത: ഒരു നൂറ്റാണ്ടിന്റെ വിപ്ലവം</h2>
                <p>1926 മുതൽ 2026 വരെയുള്ള മഹത്തായ കർമ്മപഥം</p>
            </div>

            <div className="history-analysis-content luxury-card">
                <motion.div
                    className="history-intro-ml"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="malayalam-text main-intro">
                        കേരള മുസ്ലീം നവോത്ഥാന ചരിത്രത്തിലെ സുവർണ്ണ അധ്യായമാണ് സമസ്ത കേരള ജംഇയ്യത്തുൽ ഉലമ. 1926-ൽ കോഴിക്കോട് ടൗൺ ഹാളിൽ വരക്കൽ മുല്ലക്കോയ തങ്ങളുടെ നേതൃത്വത്തിൽ രൂപീകൃതമായ ഈ മഹാപ്രസ്ഥാനം, കഴിഞ്ഞ ഒരു നൂറ്റാണ്ടായി കേരളത്തിലെ ഇസ്‌ലാമിക പാരമ്പര്യത്തിന്റെയും വിജ്ഞാനത്തിന്റെയും കാവലാളായി നിലകൊള്ളുന്നു.
                    </p>
                </motion.div>

                <div className="analysis-grid-ml">
                    <div className="analysis-item-ml">
                        <History className="ml-icon" />
                        <h4 className="serif malayalam-text">അടിത്തറയും അതിജീവനവും (1926-1950)</h4>
                        <p className="malayalam-text">
                            ആദർശ വിശുദ്ധിയോടെ പാരമ്പര്യ ഇസ്‌ലാമിനെ സംരക്ഷിക്കുക എന്ന ലക്ഷ്യത്തോടെയാണ് സമസ്ത രൂപീകൃതമായത്. പണ്ഡിതന്മാരുടെ കൂട്ടായ്മയിലൂടെ സമുദായത്തെ വഴിപിഴപ്പിക്കാനുള്ള ശ്രമങ്ങളെ പ്രതിരോധിച്ചു.
                        </p>
                    </div>

                    <div className="analysis-item-ml">
                        <BookOpen className="ml-icon" />
                        <h4 className="serif malayalam-text">വിദ്യാഭ്യാസ വിപ്ലവം (1951-1975)</h4>
                        <p className="malayalam-text">
                            1951-ൽ സ്ഥാപിതമായ മദ്രസ ബോർഡിലൂടെ ലോകത്തിന് തന്നെ മാതൃകയായ ഒരു വിദ്യാഭ്യാസ ശൃംഖല സമസ്ത കെട്ടിപ്പടുത്തു. പതിനായിരക്കണക്കിന് മദ്രസകളിലായി ലക്ഷക്കണക്കിന് വിദ്യാർത്ഥികൾ ഇന്നും വിജ്ഞാനം നുകരുന്നു.
                        </p>
                    </div>

                    <div className="analysis-item-ml">
                        <Users className="ml-icon" />
                        <h4 className="serif malayalam-text">സംഘടനാ ശാക്തീകരണം (1976-2000)</h4>
                        <p className="malayalam-text">
                            SKSSF, SYS തുടങ്ങിയ പോഷക സംഘടനകളിലൂടെ യുവജനങ്ങളെയും വിദ്യാർത്ഥികളെയും ആദർശത്തിന്റെ പാതയിൽ അണിനിരത്തി. സാംസ്കാരികവും സാമൂഹികവുമായ ഉന്നമനത്തിന് ഈ കാലഘട്ടം വലിയ പങ്കുവഹിച്ചു.
                        </p>
                    </div>

                    <div className="analysis-item-ml">
                        <Globe className="ml-icon" />
                        <h4 className="serif malayalam-text">ശതാബ്ദിയിലേക്കുള്ള കുതിപ്പ് (2001-2026)</h4>
                        <p className="malayalam-text">
                            ആധുനിക സാങ്കേതിക വിദ്യയെ ഇസ്‌ലാമിക പ്രബോധനത്തിനായി ഉപയോഗപ്പെടുത്തി ലോകമെമ്പാടും സമസ്ത വ്യാപിച്ചു. 2026-ലെ ശതാബ്ദി ആഘോഷം സമസ്തയുടെ കരുത്തും പാരമ്പര്യവും വിളംബരം ചെയ്യുന്നു.
                        </p>
                    </div>
                </div>

                <div className="analysis-conclusion-ml">
                    <h3 className="serif malayalam-text">നൂറ്റാണ്ടിന്റെ സന്ദേശം</h3>
                    <p className="malayalam-text">
                        വിജ്ഞാനം, വിനയം, സേവനം എന്ന നയരേഖയിൽ ഉറച്ചു സമുദായ ഐക്യത്തിനായി സമസ്ത ഇന്നും നിലകൊള്ളുന്നു. ഒരു നൂറ്റാണ്ട് പിന്നിടുമ്പോൾ, വരും തലമുറയ്ക്കായി പുതിയൊരു ദിശാബോധം നൽകാനാണ് സമസ്ത ലക്ഷ്യമിടുന്നത്.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default HistoryMalayalam;
