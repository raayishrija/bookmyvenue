package com.bookmyvenue.model;
import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
@Entity @Table(name="halls") @Data
public class Hall {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false) private String city;
    private String address;
    @Column(length=1000) private String description;
    private Integer capacity;
    private Double pricePerSlot;
    private String imageUrl;
    private String amenities;
    private Boolean active = true;
    @ManyToOne @JoinColumn(name="owner_id") @JsonIgnoreProperties({"password"}) private User owner;
}
