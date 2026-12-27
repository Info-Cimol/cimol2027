<?php

declare(strict_types=1);

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

final class DemoAcademicoSeeder extends Seeder
{
    public function run(): void
    {
        $integradoId = $this->ensureCurso(
            'Técnico em Informática - Integrado',
            'tecnico-informatica-integrado',
            'integrado',
        );
        $concomitanteId = $this->ensureCurso(
            'Técnico em Eletrotécnica - Concomitante',
            'tecnico-eletrotecnica-concomitante',
            'concomitante',
        );
        $disciplinaId = $this->ensureDisciplina(
            $integradoId,
            'Fundamentos de Informática',
            '1º Ano',
            120,
            1,
        );
        $turmaId = $this->ensureTurma($integradoId, 'INFO-1A-DEMO', 'manha');
        $student = $this->db->table('users')->where('email', 'estudante@cimol.local')->get()->getFirstRow('array');

        if ($student !== null) {
            $this->ensureEstudanteTurma((int) $student['id'], $turmaId);
        }

        $this->ensureHorario(
            $turmaId,
            $disciplinaId,
            'Docente de Exemplo',
            1,
            '08:00:00',
            '09:40:00',
            'Sala 01',
        );
        $this->ensureEvento('Início das Aulas — Exemplo', 'inicio_aulas', 'publico');
        $this->ensureEvento('Conselho de Classe — Exemplo', 'conselho_classe', 'privado');
        $this->ensureDisciplina($concomitanteId, 'Instalações Elétricas', '1º Semestre', 80, 1);
    }

    private function ensureCurso(string $nome, string $slug, string $modalidade): int
    {
        $row = $this->db->table('cursos')->where('slug', $slug)->get()->getFirstRow('array');

        if ($row !== null) {
            return (int) $row['id'];
        }

        $this->db->table('cursos')->insert([
            'nome' => $nome, 'slug' => $slug, 'modalidade' => $modalidade,
            'descricao_curta' => 'Curso de demonstração para desenvolvimento.',
            'descricao_completa' => 'Conteúdo de demonstração, sujeito à validação institucional.',
            'carga_horaria_total' => 1200, 'duracao_texto' => 'Exemplo', 'ativo' => 1,
            'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
        ]);

        return (int) $this->db->insertID();
    }

    private function ensureDisciplina(int $cursoId, string $nome, string $periodo, int $cargaHoraria, int $ordem): int
    {
        $row = $this->db->table('curso_disciplinas')
            ->where(['curso_id' => $cursoId, 'nome' => $nome])
            ->get()
            ->getFirstRow('array');

        if ($row !== null) {
            return (int) $row['id'];
        }

        $this->db->table('curso_disciplinas')->insert([
            'curso_id' => $cursoId, 'nome' => $nome, 'periodo_etapa' => $periodo,
            'carga_horaria' => $cargaHoraria, 'ordem' => $ordem,
            'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
        ]);

        return (int) $this->db->insertID();
    }

    private function ensureTurma(int $cursoId, string $codigo, string $turno): int
    {
        $row = $this->db->table('turmas')->where('codigo', $codigo)->get()->getFirstRow('array');

        if ($row !== null) {
            return (int) $row['id'];
        }

        $this->db->table('turmas')->insert([
            'curso_id' => $cursoId, 'codigo' => $codigo, 'turno' => $turno,
            'ano_letivo' => (int) date('Y'), 'ativo' => 1,
            'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
        ]);

        return (int) $this->db->insertID();
    }

    private function ensureEstudanteTurma(int $userId, int $turmaId): void
    {
        $exists = $this->db->table('estudante_turmas')
            ->where(['user_id' => $userId, 'turma_id' => $turmaId])
            ->countAllResults() > 0;

        if (! $exists) {
            $this->db->table('estudante_turmas')->insert([
                'user_id' => $userId, 'turma_id' => $turmaId, 'ativo' => 1,
                'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }

    private function ensureHorario(
        int $turmaId,
        int $disciplinaId,
        string $docente,
        int $dia,
        string $inicio,
        string $fim,
        string $sala,
    ): void {
    {
        $exists = $this->db->table('horarios_aula')->where([
            'turma_id' => $turmaId, 'disciplina_id' => $disciplinaId,
            'dia_semana' => $dia, 'hora_inicio' => $inicio,
        ])->countAllResults() > 0;

        if (! $exists) {
            $this->db->table('horarios_aula')->insert([
                'turma_id' => $turmaId, 'disciplina_id' => $disciplinaId,
                'docente_nome' => $docente, 'dia_semana' => $dia,
                'hora_inicio' => $inicio, 'hora_fim' => $fim, 'sala' => $sala,
                'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }

    private function ensureEvento(string $titulo, string $tipo, string $visibilidade): void
    {
        $exists = $this->db->table('eventos_calendario')->where('titulo', $titulo)->countAllResults() > 0;

        if (! $exists) {
            $inicio = date('Y-m-d H:i:s', strtotime('+30 days'));
            $this->db->table('eventos_calendario')->insert([
                'titulo' => $titulo, 'tipo' => $tipo,
                'descricao' => 'Evento de demonstração para desenvolvimento.',
                'data_inicio' => $inicio, 'dia_inteiro' => 1,
                'visibilidade' => $visibilidade,
                'created_at' => date('Y-m-d H:i:s'), 'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }
}
