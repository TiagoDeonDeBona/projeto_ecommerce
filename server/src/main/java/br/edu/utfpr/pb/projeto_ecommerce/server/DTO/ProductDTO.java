package br.edu.utfpr.pb.projeto_ecommerce.server.DTO;

import br.edu.utfpr.pb.projeto_ecommerce.server.model.Category;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDTO {
    private Long id;

    @NotBlank
    @Size(max = 100)
    private String name;

    @NotBlank
    @Size(min = 2, max = 2000)
    private String description;

    @NotNull
    @Positive
    private BigDecimal price;

    @NotBlank
    @Size(max = 200)
    private String imageUrl;

    private CategoryDTO category;
}
