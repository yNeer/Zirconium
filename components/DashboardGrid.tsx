import React from 'react';
import { View, ScrollView } from 'react-native';
import { WidgetLayoutItem } from '../types';

interface Props {
    widgets: Record<string, React.ReactNode>;
    layout: WidgetLayoutItem[];
    onEditWidget?: (id: string) => void;
}

const DashboardGrid: React.FC<Props> = ({ widgets, layout, onEditWidget }) => {
    return (
        <ScrollView contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
            <View className="flex-row flex-wrap justify-between">
                {layout.filter(item => !item.isHidden).map((item) => {
                    const WidgetComponent = widgets[item.id];
                    if (!WidgetComponent) return null;

                    const isFullWidth = item.colSpan >= 3;
                    const widthClass = isFullWidth ? 'w-full' : 'w-[48%]';

                    return (
                        <View key={item.id} className={`${widthClass} mb-4`}>
                            {WidgetComponent}
                        </View>
                    );
                })}
            </View>
        </ScrollView>
    );
};

export default DashboardGrid;
