'use client'
import { Button, Divider } from "@mui/material"
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { User, Clock, ListOrdered, Hash } from "lucide-react"

export default function Page() {
    return (
        <Card className="w-full max-w-sm shadow-lg rounded-2xl border border-gray-200">
            {/* Header */}
            <CardHeader className="bg-gradient-to-r from-purple-800 to-purple-500 text-white rounded-t-2xl p-5">
                <CardTitle className="text-lg font-semibold flex items-center justify-between">
                    <span>Counter 10</span>
                </CardTitle>
            </CardHeader>

            {/* Content */}
            <CardContent className="p-5 space-y-4">
                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <User size={18} className="text-blue-500" />
                        <span className="text-lg">Service Agent</span>
                    </div>
                    <span className="font-semibold">Ali</span>
                </div>

                <Divider />

                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <ListOrdered size={18} className="text-green-500" />
                        <span>Queue Length</span>
                    </div>
                    <span className="font-semibold">50</span>
                </div>

                <Divider />

                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <Hash size={18} className="text-purple-500" />
                        <span>Current Token</span>
                    </div>
                    <span className="font-semibold">34</span>
                </div>

                <Divider />

                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <Clock size={18} className="text-orange-500" />
                        <span>Total Wait Time</span>
                    </div>
                    <span className="font-semibold">1hr 20min</span>
                </div>
            </CardContent>

            {/* Footer */}
            <CardFooter className="flex justify-center py-4">
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "light-purple",
                        color: "white",
                        "&:hover": {
                            backgroundColor: "#ad56ffff",
                        },
                    }}
                    size="large"
                >
                    Assign Token
                </Button>
            </CardFooter>
        </Card>
    )
}
