import express, { Request, Response } from 'express';
import cors from 'cors';
import { RecoveryResult } from './types';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/calculate', (req: Request, res: Response) => {
    const { bim1, bim2 } = req.body;

    if (typeof bim1 !== 'number' || typeof bim2 !== 'number') {
        return res.status(400).json({ error: 'Las notas deben ser números' });
    }

    if (bim1 < 1 || bim1 > 20 || bim2 < 1 || bim2 > 20) {
        return res.status(400).json({ error: 'Las notas deben estar entre 1 y 20' });
    }

    const total = bim1 + bim2;
    let status: string;
    let message: string;

    if (total >= 28) {
        status = 'APPROVED';
        message = '¡Felicidades! Has aprobado la materia';
    } else if (total < 18) {
        status = 'FAILED';
        message = 'Has perdido la materia';
    } else {
        status = 'RECOVERY';
        message = 'Debes Presentarte a Recuperación';
    }

    res.json({
        bim1,
        bim2,
        total,
        status,
        message
    });
});

app.post('/api/recovery', (req: Request, res: Response) => {
    const { bim1, bim2, examScore } = req.body;

    if (typeof bim1 !== 'number' || typeof bim2 !== 'number' || typeof examScore !== 'number') {
        return res.status(400).json({ error: 'Todos los valores deben ser números' });
    }

    if (examScore < 0 || examScore > 40) {
        return res.status(400).json({ error: 'La nota del examen debe estar entre 0 y 40' });
    }

    const total = bim1 + bim2 + examScore;
    const passed = examScore >= 24 && total >= 48;

    let result: RecoveryResult;
    let message: string;

    if (passed) {
        result = 'APPROVED';
        message = '¡Felicidades! Has aprobado en recuperación';
    } else {
        result = 'FAILED';
        if (examScore < 24) {
            message = 'No aprobaste. Necesitas obtener al menos 24 en el examen';
        } else {
            message = 'No aprobaste. La suma total debe ser al menos 48';
        }
    }

    res.json({
        bim1,
        bim2,
        examScore,
        total,
        result,
        passed,
        message
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
