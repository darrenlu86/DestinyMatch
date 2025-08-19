import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { marriageAnalysisSchema, type MarriageAnalysisRequest, type AnalysisResult } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface MarriageAnalysisFormProps {
  onSubmit: (data: MarriageAnalysisRequest) => void;
  onAnalysisComplete: (result: AnalysisResult) => void;
  onError: (error: string) => void;
}

const timeOptions = [
  { value: "子時", label: "子時 (23:00-01:00)" },
  { value: "丑時", label: "丑時 (01:00-03:00)" },
  { value: "寅時", label: "寅時 (03:00-05:00)" },
  { value: "卯時", label: "卯時 (05:00-07:00)" },
  { value: "辰時", label: "辰時 (07:00-09:00)" },
  { value: "巳時", label: "巳時 (09:00-11:00)" },
  { value: "午時", label: "午時 (11:00-13:00)" },
  { value: "未時", label: "未時 (13:00-15:00)" },
  { value: "申時", label: "申時 (15:00-17:00)" },
  { value: "酉時", label: "酉時 (17:00-19:00)" },
  { value: "戌時", label: "戌時 (19:00-21:00)" },
  { value: "亥時", label: "亥時 (21:00-23:00)" },
];

export default function MarriageAnalysisForm({ onSubmit, onAnalysisComplete, onError }: MarriageAnalysisFormProps) {
  const form = useForm<MarriageAnalysisRequest>({
    resolver: zodResolver(marriageAnalysisSchema),
    defaultValues: {
      maleData: {
        name: "",
        birthDate: "",
        birthTime: "",
        birthPlace: "",
        calendarType: "solar",
      },
      femaleData: {
        name: "",
        birthDate: "",
        birthTime: "",
        birthPlace: "",
        calendarType: "solar",
      },
    },
  });

  const analysisMutation = useMutation({
    mutationFn: async (data: MarriageAnalysisRequest) => {
      const response = await apiRequest("POST", "/api/marriage-analysis", data);
      return await response.json();
    },
    onSuccess: (result: AnalysisResult) => {
      onAnalysisComplete(result);
    },
    onError: (error: any) => {
      onError(error.message || "分析過程發生錯誤，請稍後重試");
    },
  });

  const handleSubmit = (data: MarriageAnalysisRequest) => {
    onSubmit(data);
    analysisMutation.mutate(data);
  };

  return (
    <section className="mb-12">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Male Input Card */}
            <Card className="bg-gradient-to-br from-dark-charcoal to-deep-brown border-2 border-chinese-gold/40 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-chinese-gold to-warm-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-dark-charcoal">男</span>
                  </div>
                  <h3 className="text-xl font-bold text-chinese-gold">新郎資料</h3>
                </div>
                
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="maleData.name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">姓名</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="請輸入新郎姓名"
                            data-testid="input-male-name"
                            className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-gold focus:outline-none transition-colors placeholder:text-gray-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="maleData.calendarType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-cream font-medium">曆法</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger 
                                data-testid="select-male-calendar"
                                className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-gold"
                              >
                                <SelectValue placeholder="選擇曆法" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="solar">國曆</SelectItem>
                              <SelectItem value="lunar">農曆</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="maleData.birthDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-cream font-medium">出生日期</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              type="date"
                              data-testid="input-male-date"
                              className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-gold focus:outline-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="maleData.birthTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">出生時辰</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              data-testid="select-male-time"
                              className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-gold"
                            >
                              <SelectValue placeholder="請選擇時辰" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timeOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="maleData.birthPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">出生地點</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="請輸入出生城市"
                            data-testid="input-male-location"
                            className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-gold focus:outline-none transition-colors placeholder:text-gray-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Female Input Card */}
            <Card className="bg-gradient-to-br from-dark-charcoal to-deep-brown border-2 border-chinese-red/40 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-chinese-red to-dark-red rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-cream">女</span>
                  </div>
                  <h3 className="text-xl font-bold text-chinese-red">新娘資料</h3>
                </div>
                
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="femaleData.name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">姓名</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="請輸入新娘姓名"
                            data-testid="input-female-name"
                            className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-red focus:outline-none transition-colors placeholder:text-gray-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="femaleData.calendarType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-cream font-medium">曆法</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger 
                                data-testid="select-female-calendar"
                                className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-red"
                              >
                                <SelectValue placeholder="選擇曆法" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="solar">國曆</SelectItem>
                              <SelectItem value="lunar">農曆</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="femaleData.birthDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-cream font-medium">出生日期</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              type="date"
                              data-testid="input-female-date"
                              className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-red focus:outline-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="femaleData.birthTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">出生時辰</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              data-testid="select-female-time"
                              className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-red"
                            >
                              <SelectValue placeholder="請選擇時辰" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timeOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="femaleData.birthPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-cream font-medium">出生地點</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="請輸入出生城市"
                            data-testid="input-female-location"
                            className="bg-cream text-gray-800 border-2 border-transparent focus:border-chinese-red focus:outline-none transition-colors placeholder:text-gray-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Submit Button */}
          <div className="text-center mt-12">
            <Button 
              type="submit"
              disabled={analysisMutation.isPending}
              data-testid="button-analyze"
              className="bg-gradient-to-r from-chinese-gold to-warm-gold hover:from-warm-gold hover:to-chinese-gold text-gray-800 font-bold py-4 px-12 rounded-full text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              {analysisMutation.isPending ? "分析中..." : "開始合八字分析"}
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
}